"use client";
import { useState } from "react";
import EnvelopeIntro from "@/components/EnvelopeIntro";
import Hero from "@/components/Hero";
import CouplePhotos from "@/components/CouplePhotos";
import Story from "@/components/Story";
import Itinerary from "@/components/Itinerary";
import Venues from "@/components/Venues";
import Gallery from "@/components/Gallery";
import RsvpForm from "@/components/RsvpForm";
import Gifting from "@/components/Gifting";
import Guestbook from "@/components/Guestbook";
import Footer from "@/components/Footer";

export default function Home() {
  const [siteVisible, setSiteVisible] = useState(false);

  return (
    <>
      <EnvelopeIntro onOpen={() => setSiteVisible(true)} />
      <div className={`transition-opacity duration-700 ${siteVisible ? "opacity-100" : "opacity-0"}`}>
        <Hero />
        <CouplePhotos />
        <Story />
        <Itinerary />
        <Venues />
        <Gallery />
        <RsvpForm />
        <Gifting />
        <Guestbook />
        <Footer />
      </div>
    </>
  );
}