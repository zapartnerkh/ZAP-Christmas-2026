import { HomeClient } from "@/components/HomeClient";
import { getGalleryImages } from "@/lib/galleryImages";

export default function HomePage() {
  const galleryImages = getGalleryImages();
  return <HomeClient galleryImages={galleryImages} />;
}
