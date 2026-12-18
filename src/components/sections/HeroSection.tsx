import { useState, useEffect, useCallback } from "react";
import splashImages from "virtual:splash-images";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, BookOpen, Users, Lightbulb } from "lucide-react";

interface HeroSectionProps {
  onSectionChange: (section: string) => void;
}

const AUTO_SLIDE_MS = 2300;

const CARD_THEMES = [
  { frame: "#558259", overlay: "rgba(74, 120, 78, 0.84)" },
  { frame: "#C73E6B", overlay: "rgba(182, 46, 91, 0.84)" },
  { frame: "#2577B5", overlay: "rgba(28, 102, 160, 0.84)" },
  { frame: "#7C45C2", overlay: "rgba(104, 54, 173, 0.84)" },
];

const SPLASH_META = [
  {
    category: "Diksha School, Gurugram • 19 Nov 2026",
    title: "Art of Reuse: Promoting Creativity and Sustainability",
    description:
      "75 students of Grades 6–8 explored sustainable practices at Diksha School, Palam Vihar, Sector 3, starting with an interactive discussion on waste management and reusing everyday materials.",
  },
  {
    category: "Art of Reuse • Grades 6–8 (75 Students)",
    title: "Hands-On Paper-Mâché Activity",
    description:
      "Students participated enthusiastically in a paper-mâché workshop, using shredded paper, Fevicol, and moulds to create decorative objects.",
  },
  {
    category: "Diksha School, Palam Vihar • Sector 3",
    title: "Paper Rose-Making & Creative Expression",
    description:
      "Alongside moulding decorative objects, a demonstration on paper rose-making further encouraged students' creativity and artistic expression.",
  },
  {
    category: "Environmental Awareness • 19 Nov 2026",
    title: "Teamwork & Hands-On Learning",
    description:
      "Working together at Diksha School, Gurugram, the workshop promoted environmental awareness, teamwork, and joyful hands-on learning.",
  },
  {
    category: "Art of Reuse • Grades 6–8",
    title: "Transforming Waste into Value",
    description:
      "Through creativity and responsible use of resources, students saw firsthand how everyday waste can be transformed into valuable creations.",
  },
  {
    category: "Diksha School, Gurugram • 19 Nov 2026",
    title: "Celebrating Creativity Together",
    description:
      "The workshop concluded with the distribution of chocolates to all 75 participants, celebrating sustainability, creativity, and collaborative spirit.",
  },
];

const HeroSection = ({ onSectionChange }: HeroSectionProps) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const totalSlides = splashImages.length;

  const prevSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setIsExpanded(false);
    setSlideIndex((i) => (i - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const nextSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setIsExpanded(false);
    setSlideIndex((i) => (i + 1) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;
    const interval = setInterval(nextSlide, AUTO_SLIDE_MS);
    return () => clearInterval(interval);
  }, [totalSlides, isPaused, nextSlide]);
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-20 h-20 bg-accent rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-secondary rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-educational-blue rounded-full animate-pulse delay-2000"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-accent rounded-full animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-up">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
                Advancing Education through{" "}
                <span className="text-accent">AI-Driven Innovation</span>
              </h1>
              <p className="text-xl text-white/90 leading-relaxed">
                Empowering educators, leaders, and learners from preschool to beyond with 
                cutting-edge interventions, innovative pedagogy, and inclusive learning environments.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              {/* Removed Learn More button */}
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => onSectionChange("contact")}
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                Contact Us
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <BookOpen className="w-6 h-6 text-accent" />
                </div>
                <p className="text-2xl font-bold text-white">500+</p>
                <p className="text-white/80 text-sm">Programs + Projects</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <p className="text-2xl font-bold text-white">60K+</p>
                <p className="text-white/80 text-sm">Educators</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-educational-blue/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Lightbulb className="w-6 h-6 text-educational-blue" />
                </div>
                <p className="text-2xl font-bold text-white">AI-Driven</p>
                <p className="text-white/80 text-sm">Innovation</p>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          {/* <div className="relative">
            <div
              className="relative z-10"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {splashImages.length > 0 && (() => {
                const src = splashImages[slideIndex];
                const theme = CARD_THEMES[slideIndex % CARD_THEMES.length];
                const meta = SPLASH_META[slideIndex % SPLASH_META.length];

                return (
                  <div className="max-w-lg mx-auto">
                    <button
                      key={src}
                      type="button"
                      onClick={() => setIsExpanded((prev) => !prev)}
                      style={{ backgroundColor: theme.frame }}
                      className="group relative w-full text-left overflow-hidden aspect-[4/3] p-2.5 rounded-xl shadow-strong transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white animate-fade-in"
                      aria-label={`${meta.title}: ${meta.description}`}
                    >
                      <div className="relative h-full w-full overflow-hidden rounded">
                        <img
                          src={src}
                          alt={meta.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white transition-all duration-300"
                          style={{ backgroundColor: theme.overlay }}
                        >
                          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/85 mb-1">
                            {meta.category}
                          </p>
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold leading-tight text-white">
                            {meta.title}
                          </h3>
                          <div
                            className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                              isExpanded
                                ? "grid-rows-[1fr]"
                                : "grid-rows-[0fr] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]"
                            }`}
                          >
                            <div className="overflow-hidden">
                              <p className="pt-2.5 text-xs sm:text-sm leading-relaxed text-white/95">
                                {meta.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>

                    {totalSlides > 1 && (
                      <div className="mt-4 flex items-center justify-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 rounded-full bg-white/15 border-white/30 text-white hover:bg-white/25 hover:text-white"
                          onClick={prevSlide}
                          aria-label="Previous splash image"
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </Button>

                        <div className="flex items-center gap-2">
                          {Array.from({ length: totalSlides }).map((_, i) => (
                            <button
                              key={i}
                              type="button"
                              aria-label={`Show splash image ${i + 1}`}
                              aria-current={i === slideIndex ? "true" : undefined}
                              className={`h-2 rounded-full transition-all duration-200 ${
                                i === slideIndex
                                  ? "w-6 bg-white"
                                  : "w-2 bg-white/40 hover:bg-white/70"
                              }`}
                              onClick={() => {
                                setIsExpanded(false);
                                setSlideIndex(i);
                              }}
                            />
                          ))}
                        </div>

                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 rounded-full bg-white/15 border-white/30 text-white hover:bg-white/25 hover:text-white"
                          onClick={nextSlide}
                          aria-label="Next splash image"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
            Background Glow
            <div className="absolute inset-0 bg-gradient-accent opacity-20 blur-3xl transform scale-110"></div>
          </div> */}
          
        </div>
      </div>
    </section>
  );
};

export default HeroSection;