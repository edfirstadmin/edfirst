import { useState, useEffect, useCallback } from "react";
import galleryImages from "virtual:gallery-images";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

const IMAGES_PER_SLIDE = 8; // 2 rows x 4 images
const AUTO_SLIDE_MS = 4000;

const GallerySection = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = Math.ceil(galleryImages.length / IMAGES_PER_SLIDE);
  const startIdx = slideIndex * IMAGES_PER_SLIDE;
  const visibleImages = galleryImages.slice(startIdx, startIdx + IMAGES_PER_SLIDE);

  const prevSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setSlideIndex((i) => (i - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const nextSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setSlideIndex((i) => (i + 1) % totalSlides);
  }, [totalSlides]);

  const navigateLightbox = useCallback(
    (delta: number) => {
      if (selectedIndex === null || galleryImages.length === 0) return;
      const next = (selectedIndex + delta + galleryImages.length) % galleryImages.length;
      setSelectedIndex(next);
      setSlideIndex(Math.floor(next / IMAGES_PER_SLIDE));
    },
    [selectedIndex]
  );

  useEffect(() => {
    if (totalSlides <= 1 || selectedIndex !== null || isPaused) return;
    const interval = setInterval(nextSlide, AUTO_SLIDE_MS);
    return () => clearInterval(interval);
  }, [totalSlides, selectedIndex, isPaused, nextSlide]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") navigateLightbox(-1);
      if (e.key === "ArrowRight") navigateLightbox(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, navigateLightbox]);

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-primary-light/5 to-accent-light/5">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">Gallery</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Moments from our workshops, training programs, and educational initiatives
          </p>
          <div className="w-24 h-1 bg-gradient-accent rounded-full mx-auto mt-4"></div>
        </div>

        {galleryImages.length === 0 ? (
          <Card className="shadow-medium border-0 bg-white/80">
            <CardContent className="p-8 text-center text-muted-foreground">
              No gallery images available yet.
            </CardContent>
          </Card>
        ) : (
          <Card
            className="shadow-medium border-0 bg-gradient-to-br from-white to-accent-light/5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <CardContent className="p-4 sm:p-6">
              <div className="relative">
                {/* 2 rows x 4 images grid */}
                <div
                  key={slideIndex}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in"
                >
                  {visibleImages.map((src, idx) => {
                    const globalIdx = startIdx + idx;
                    return (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setSelectedIndex(globalIdx)}
                        className="group relative overflow-hidden rounded-xl bg-white shadow-soft hover:shadow-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary aspect-[4/3]"
                        aria-label={`View gallery image ${globalIdx + 1}`}
                      >
                        <img
                          src={src}
                          alt={`Gallery ${globalIdx + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Slide Controls */}
                {totalSlides > 1 && (
                  <div className="pointer-events-none absolute inset-y-1/2 -translate-y-1/2 left-2 right-2 flex justify-between">
                    <Button
                      variant="outline"
                      size="icon"
                      className="pointer-events-auto h-9 w-9 rounded-full bg-white/95 hover:bg-white shadow-medium"
                      onClick={prevSlide}
                      aria-label="Previous image set"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="pointer-events-auto h-9 w-9 rounded-full bg-white/95 hover:bg-white shadow-medium"
                      onClick={nextSlide}
                      aria-label="Next image set"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Indicators */}
              {totalSlides > 1 && (
                <div className="mt-5 flex items-center justify-center gap-3">
                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalSlides }).map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        aria-label={`Go to image set ${i + 1}`}
                        aria-current={i === slideIndex ? "true" : undefined}
                        className={`h-2.5 rounded-full transition-all duration-200 ${
                          i === slideIndex ? "w-6 bg-primary" : "w-2.5 bg-muted hover:bg-primary/40"
                        }`}
                        onClick={() => setSlideIndex(i)}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {slideIndex + 1} / {totalSlides}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20 hover:text-white"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close gallery viewer"
          >
            <X className="h-6 w-6" />
          </Button>

          {galleryImages.length > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateLightbox(-1);
                }}
                aria-label="Previous image"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateLightbox(1);
                }}
                aria-label="Next image"
              >
                <ArrowRight className="h-5 w-5" />
              </Button>
            </>
          )}

          <div
            className="flex flex-col items-center max-w-5xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[selectedIndex]}
              alt={`Gallery ${selectedIndex + 1}`}
              className="max-h-[82vh] max-w-full object-contain rounded-lg shadow-2xl"
            />
            <span className="mt-3 text-sm text-white/80">
              {selectedIndex + 1} / {galleryImages.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;

