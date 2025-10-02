import { useState } from "react";
import { X } from "lucide-react";
import gallery1 from "@/assets/gallery1.jpg";
import gallery2 from "@/assets/gallery2.jpg";
import gallery3 from "@/assets/gallery3.jpg";
import gallery4 from "@/assets/gallery4.jpg";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: gallery1, alt: "CABSSA Team Gathering" },
    { src: gallery2, alt: "Tech Negotia Welcome Ceremony" },
    { src: gallery3, alt: "Pioneer 2025 Award Ceremony" },
    { src: gallery4, alt: "CABSSA Team Achievement" },
  ];

  return (
    <section id="gallery" className="py-20 px-6 bg-gradient-to-b from-transparent via-secondary/5 to-transparent">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
            GALLERY
          </h2>
          <p className="text-xl text-muted-foreground">
            Moments that define our journey
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl aspect-video cursor-pointer animate-scaleIn bg-black"
              style={{ animationDelay: `${index * 0.15}s` }}
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 ring-2 ring-transparent group-hover:ring-primary transition-all duration-300 rounded-2xl" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <img
            src={selectedImage}
            alt="Gallery item"
            className="max-w-full max-h-full object-contain animate-scaleIn"
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
