// src/components/LightboxGallery.tsx
"use client";

import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Captions from "yet-another-react-lightbox/plugins/captions";

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

interface LightboxGalleryProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  images: { src: string; title?: string; description?: string }[];
}

export default function LightboxGallery({
  open,
  setOpen,
  images,
}: LightboxGalleryProps) {
  return (
    <Lightbox
      open={open}
      close={() => setOpen(false)}
      slides={images}
      plugins={[Captions, Thumbnails]}
    />
  );
}
