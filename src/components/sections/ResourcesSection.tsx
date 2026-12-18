import { useState, useEffect } from "react";
import journalPdfs from "virtual:journal-pdfs";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, ExternalLink, FileText, X } from "lucide-react";

const formatPdfTitle = (url: string) => {
  const rawName = decodeURIComponent(url.split("/").pop() ?? "");
  return rawName
    .replace(/\.pdf$/i, "")
    .replace(/_/g, " ")
    .replace(/-/g, " - ")
    .replace(/\s+/g, " ")
    .trim();
};

interface ResourceItem {
  name: string;
  description: string;
  image: string;
  galleryTitle?: string;
  galleryImages?: string[];
}

interface ResourceCategory {
  title: string;
  icon: typeof BookOpen;
  iconGradient: string;
  cardGradient: string;
  items: ResourceItem[];
}

const bilingualGalleryImages = [
  "/edfirst-data/bilingual_books/bb1.png",
  "/edfirst-data/bilingual_books/bb2.png",
  "/edfirst-data/bilingual_books/bb3.png",
];

const supplementaryBooksGalleryImages = [
  "/edfirst-data/supplementary_books/sb1.png",
  "/edfirst-data/supplementary_books/sb2.png",
  "/edfirst-data/supplementary_books/sb3.png",
];

const resourceCategories: ResourceCategory[] = [
  {
    title: "Educational Resources",
    icon: BookOpen,
    iconGradient: "from-educational-blue to-educational-blue/80",
    cardGradient: "from-educational-blue/20 to-educational-blue-light/30",
    items: [
      {
        name: "Science for Little Learners",
        image: "/edfirst-data/ed426868-d309-4bcf-a37f-a4f4e6ab601c.png",
        description: "Engaging science curriculum designed for young learners",
      },
      {
        name: "Fun with Grammar",
        image: "/edfirst-data/191a6a71-b3f4-4a0c-9054-320c59dacd8e.png",
        description: "Interactive grammar learning materials for Grade 4 students",
      },
      {
        name: "Word Search Activities",
        image: "/edfirst-data/298f05da-de21-4e91-9ec0-952064730f0a.png",
        description: "Level-1 word search puzzles for vocabulary development",
      },
    ],
  },
  {
    title: "Publications",
    icon: FileText,
    iconGradient: "from-accent to-accent/80",
    cardGradient: "from-primary/20 to-primary-light/30",
    items: [
      {
        name: "Supplementary Books",
        image: supplementaryBooksGalleryImages[0],
        description: "Comprehensive educational materials supporting curriculum objectives",
        galleryTitle: "Supplementary Books Gallery",
        galleryImages: supplementaryBooksGalleryImages,
      },
      {
        name: "Bilingual Books/ Multilingual Books",
        image: bilingualGalleryImages[0],
        description: "Multi-language educational resources promoting inclusive learning",
        galleryTitle: "Bilingual/Multilingual Books Gallery",
        galleryImages: bilingualGalleryImages,
      },
    ],
  },
];

const ResourcesSection = () => {
  const [activeGallery, setActiveGallery] = useState<{
    title: string;
    images: string[];
  } | null>(null);
  const [fullImageSrc, setFullImageSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!activeGallery && !fullImageSrc) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (fullImageSrc) {
        setFullImageSrc(null);
      } else {
        setActiveGallery(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeGallery, fullImageSrc]);

  return (
    <section
      id="resources"
      className="py-20 bg-gradient-to-br from-primary-light/5 to-educational-blue-light/10"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">Resources</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Educational resources and publications designed to promote inclusive, engaging learning across grades
          </p>
        </div>

        {/* Resource Categories */}
        <div className="space-y-16">
          {resourceCategories.map((category, categoryIndex) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.title}
                className="animate-fade-up"
                style={{ animationDelay: `${categoryIndex * 150}ms` }}
              >
                {/* Category Header */}
                <div className="flex items-center space-x-4 mb-8">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${category.iconGradient} rounded-xl flex items-center justify-center shadow-medium`}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-primary">{category.title}</h3>
                    <div className="w-24 h-1 bg-gradient-accent rounded-full mt-2"></div>
                  </div>
                </div>

                {/* Category Items */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.items.map((item) => {
                    const hasGallery = Boolean(item.galleryImages?.length);
                    const handleImageClick = () => {
                      if (hasGallery && item.galleryImages) {
                        setActiveGallery({
                          title: item.galleryTitle ?? item.name,
                          images: item.galleryImages,
                        });
                      } else {
                        setFullImageSrc(item.image);
                      }
                    };

                    return (
                      <Card
                        key={item.name}
                        className={`shadow-medium hover:shadow-strong transition-all duration-300 border-0 bg-gradient-to-br ${category.cardGradient} hover:scale-105 group`}
                      >
                        <CardContent className="p-6">
                          <button
                            type="button"
                            onClick={handleImageClick}
                            className="mb-4 block w-full overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            aria-label={
                              hasGallery
                                ? `Open ${item.name} gallery`
                                : `View ${item.name}`
                            }
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </button>
                          <div className="space-y-3">
                            <h4 className="text-lg font-bold text-primary leading-tight">
                              {item.name}
                            </h4>
                            <p className="text-muted-foreground leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Journals PDFs */}
          {journalPdfs.length > 0 && (
            <div
              className="animate-fade-up"
              style={{ animationDelay: `${resourceCategories.length * 150}ms` }}
            >
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-xl flex items-center justify-center shadow-medium">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-primary">Journals</h3>
                  <div className="w-24 h-1 bg-gradient-accent rounded-full mt-2"></div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {journalPdfs.map((pdfUrl) => {
                  const title = formatPdfTitle(pdfUrl);
                  return (
                    <a
                      key={pdfUrl}
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={`Open ${title} PDF in a new tab`}
                    >
                      <Card className="h-full shadow-medium hover:shadow-strong transition-all duration-300 border-0 bg-gradient-to-br from-secondary/15 to-secondary-light/25 hover:scale-[1.02]">
                        <CardContent className="p-5 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4 min-w-0">
                            <div className="w-11 h-11 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-semibold text-primary leading-snug group-hover:text-secondary transition-colors">
                                {title}
                              </h4>
                              <p className="text-xs text-muted-foreground mt-1">PDF Document</p>
                            </div>
                          </div>
                          <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </CardContent>
                      </Card>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Category Gallery Modal */}
      {activeGallery && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setActiveGallery(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeGallery.title}
        >
          <div
            className="bg-white rounded-lg p-6 max-w-3xl w-full relative max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute top-3 right-3 text-black hover:text-primary p-1"
              onClick={() => setActiveGallery(null)}
              aria-label="Close Gallery"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-semibold mb-4 text-center">{activeGallery.title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {activeGallery.images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  className="rounded overflow-hidden shadow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  onClick={() => setFullImageSrc(src)}
                >
                  <img
                    src={src}
                    alt={`${activeGallery.title} ${idx + 1}`}
                    className="object-cover w-full h-48"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full Image Modal */}
      {fullImageSrc && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setFullImageSrc(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Full image view"
        >
          <div
            className="relative max-w-4xl w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute top-4 right-4 text-white hover:text-white/80 p-1"
              onClick={() => setFullImageSrc(null)}
              aria-label="Close Full Image"
            >
              <X className="h-7 w-7" />
            </button>
            <img
              src={fullImageSrc}
              alt="Full view"
              className="max-h-[90vh] max-w-full rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default ResourcesSection;

