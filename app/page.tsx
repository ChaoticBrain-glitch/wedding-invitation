import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import Events from "@/components/Events";
import Venue from "@/components/Venue";
import Gallery from "@/components/Gallery";
import Videos from "@/components/Videos";
import InvitationCard from "@/components/InvitationCard";
import RSVP from "@/components/RSVP";
import Footer from "@/components/Footer";
import MusicPlayer from "@/components/MusicPlayer";
import { getHeroImage, getGalleryImages, getVenueImages } from "@/lib/images";

export default function Home() {
  // Get images at build time (server-side)
  const heroImage = getHeroImage();
  const galleryImages = getGalleryImages();
  const venueImages = getVenueImages();

  return (
    <main className="min-h-screen overflow-x-hidden w-full">
      <Navbar />
      <Hero heroImage={heroImage} />
      <Welcome />
      <Events />
      <Venue venueImages={venueImages} />
      <Gallery images={galleryImages} />
      <Videos />
      <InvitationCard />
      <RSVP />
      <Footer />
      <MusicPlayer />
    </main>
  );
}
