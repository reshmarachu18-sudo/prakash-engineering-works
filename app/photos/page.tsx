
import type { Metadata } from "next";

import PhotoGallery from "@/components/photo-gallery";

import {
  getGalleryPhotos,
} from "@/lib/gallery-images";

export const metadata: Metadata = {
  title: "Our Photos | Prakash Engineering Works",
  description:
    "Explore our engineering projects, metal fabrication, roofing solutions, workshop activities and skilled team through our photo gallery.",
};

export default async function PhotosPage() {
  const { photos } = await getGalleryPhotos();

  return <PhotoGallery photos={photos} />;
}
