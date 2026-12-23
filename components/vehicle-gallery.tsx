"use client";

import { useState } from "react";

type GalleryImage = { src: string; alt: string; position?: string };

export default function VehicleGallery({ images }: { images: GalleryImage[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = images[selectedIndex] ?? images[0];

  if (!selectedImage) return null;

  const selectPrevious = () => setSelectedIndex((index) => (index - 1 + images.length) % images.length);
  const selectNext = () => setSelectedIndex((index) => (index + 1) % images.length);
  const thumbnailStart = Math.min(Math.max(selectedIndex - 2, 0), Math.max(images.length - 6, 0));
  const visibleThumbnails = images.slice(thumbnailStart, thumbnailStart + 6);

  return (
    <div className="vehicle-gallery">
      <div className="vehicle-gallery-main">
        <img src={selectedImage.src} alt={selectedImage.alt} />
        <button className="vehicle-save-button" type="button" aria-label="Save vehicle">♡</button>
        {images.length > 1 && <>
          <button className="vehicle-gallery-arrow vehicle-gallery-previous" type="button" aria-label="Previous vehicle photo" onClick={selectPrevious}>←</button>
          <button className="vehicle-gallery-arrow vehicle-gallery-next" type="button" aria-label="Next vehicle photo" onClick={selectNext}>→</button>
        </>}
        <span className="vehicle-gallery-count"><span aria-hidden="true">▣</span> {selectedIndex + 1} / {images.length}</span>
      </div>
      <div className="vehicle-gallery-thumbnails" aria-label="Vehicle photo previews">
        {visibleThumbnails.map((image, thumbnailIndex) => {
          const index = thumbnailStart + thumbnailIndex;
          return (
          <button className={`vehicle-gallery-thumbnail${index === selectedIndex ? " is-selected" : ""}`} key={`${image.src}-${index}`} type="button" aria-label={`Show photo ${index + 1}: ${image.alt}`} aria-pressed={index === selectedIndex} onClick={() => setSelectedIndex(index)}>
            <img src={image.src} alt="" style={{ objectPosition: image.position ?? "center" }} />
          </button>
          );
        })}
      </div>
    </div>
  );
}
