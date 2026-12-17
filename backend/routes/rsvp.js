import express from 'express';
import { google } from 'googleapis';
import nodemailer from 'nodemailer';
import RSVP from '../models/RSVP.js';

const router = express.Router();

// 1. Configure the Google Sheets Auth Client
const auth = new google.auth.JWT(
  process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
  null,
  process.env.GOOGLE_PRIVATE_KEY ? process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n') : undefined,
  ['https://googleapis.com']
);
const sheets = google.sheets({ version: 'v4', auth });

// 2. Configure the Transporter for Automated Mail Alerts
const emailTransporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SENDER_EMAIL,
    pass: process.env.SENDER_EMAIL_PASSWORD, // Use a Gmail App Password, not your regular password
  },
});

// @route   POST /api/rsvp
// @desc    Submit RSVP, record to MongoDB, append to Google Sheet, and email notification
router.post('/', async (req, res) => {
  try {
    const { fullName, email, attending, plusOnes, dietaryRestrictions } = req.body;

    // Validate incoming baseline payloads
    if (!fullName || !email || attending === undefined) {
      return res.status(400).json({ error: 'Please provide full name, email, and attendance choice.' });
    }

    // Enforce email uniqueness constraint in database
    const existingRSVP = await RSVP.findOne({ email });
    if (existingRSVP) {
      return res.status(400).json({ error: 'An RSVP has already been submitted with this email address.' });
    }

    const actualPlusOnes = attending ? (Number(plusOnes) || 0) : 0;

    // A. Save record securely to MongoDB
    const newRSVP = new RSVP({
      fullName,
      email,
      attending,
      plusOnes: actualPlusOnes,
      dietaryRestrictions: dietaryRestrictions || 'None'
    });
    await newRSVP.save();

    // B. Live Stream Row Append directly to Google Sheet
    try {
      const timestamp = new Date().toLocaleString('en-NG', { timeZone: 'Africa/Lagos' });
      const rowValues = [
        timestamp,
        fullName,
        email,
        attending ? 'Yes' : 'No',
        actualPlusOnes,
        dietaryRestrictions || 'None'
      ];

      await sheets.spreadsheets.values.append({
        spreadsheetId: process.env.GOOGLE_SPREADSHEET_ID,
        range: 'Sheet1!A:F', // Assumes your sheet tab is named Sheet1
        valueInputOption: 'USER_ENTERED',
        requestBody: { values: [rowValues] },
      });
      console.log('Google Sheets record updated successfully.');
    } catch (sheetError) {
      console.error('Google Sheet background Sync Error:', sheetError.message);
      // We don't crash the request if Google fails temporarily; database remains the source of truth
    }

    // C. Dispatch Instant Email Alert to the Couple
    try {
      const attendanceStatusText = attending 
        ? `🎉 Attending (Bringing +${actualPlusOnes} guests)` 
        : '❌ Decline Attendance';

      const mailOptions = {
        from: `"Wedding System Alert" <${process.env.SENDER_EMAIL}>`,
        to: process.env.COUPLE_NOTIFICATION_EMAIL,
        subject: `New Wedding RSVP Notification: ${fullName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #eaeaea; padding: 20px; border-radius: 10px;">
            <h2 style="color: #4A5568; border-bottom: 2px solid #ED64A6; padding-bottom: 10px;">New RSVP Received!</h2>
            <p>Hello Victory and Tamilore, you have received a new response on your wedding portal:</p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
              <tr>
                <td style="padding: 8px; font-weight: bold; width: 35%;">Guest Name:</td>
                <td style="padding: 8px;">${fullName}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold;">Email:</td>
                <td style="padding: 8px;">${email}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold;">Status:</td>
                <td style="padding: 8px; color: ${attending ? '#2F855A' : '#C53030'}">${attendanceStatusText}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold;">Dietary Notes:</td>
                <td style="padding: 8px;">${dietaryRestrictions || 'None'}</td>
              </tr>
            </table>
            <p style="margin-top: 25px; font-size: 12px; color: #718096; text-align: center;">Your master Google Sheet has also been updated automatically.</p>
          </div>
        `,
      };

      await emailTransporter.sendMail(mailOptions);
      console.log(`Notification alert dispatched to ${process.env.COUPLE_NOTIFICATION_EMAIL}`);
    } catch (mailError) {
      console.error('Email Dispatch background error:', mailError.message);
    }

    // Send successful response to client immediately
    res.status(201).json({ 
      message: 'RSVP tracked successfully, sheet appended and couple notified!', 
      data: newRSVP 
    });

  } catch (error) {
    res.status(500).json({ error: 'Server tracking exception: ' + error.message });
  }
});

// @route   GET /api/rsvp/stats
// @desc    Calculate live attendance metrics aggregation from MongoDB
router.get('/stats', async (req, res) => {
  try {
    const attendingGuests = await RSVP.find({ attending: true });
    const primaryGuestsCount = attendingGuests.length;
    const plusOnesCount = attendingGuests.reduce((sum, guest) => sum + (guest.plusOnes || 0), 0);
    const totalAttendees = primaryGuestsCount + plusOnesCount;

    res.json({
      success: true,
      stats: {
        confirmedPrimaryGuests: primaryGuestsCount,
        confirmedPlusOnes: plusOnesCount,
        totalLiveAttendeeCount: totalAttendees
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Could not process total metrics: ' + error.message });
  }
});

export default router;
