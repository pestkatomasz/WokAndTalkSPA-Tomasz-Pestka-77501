import React from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Trophy, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onTabChange: (tab: string) => void;
}

export function HomePage({ onTabChange }: HomePageProps) {
  const [currentSlide, setCurrentSlide] = React.useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1599951420058-5ec049a03e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcGFuZGElMjBjYXJ0b29ufGVufDF8fHx8MTc2MTMxMjk2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Naucz się chińskiego, zanim panda cię zje!",
      subtitle: "Rozpocznij swoją przygodę z językiem chińskim już dziś",
      cta: "Rozpocznij naukę",
      tab: "learn"
    },
    {
      image: "https://images.unsplash.com/photo-1610494514312-43c7a9ee9276?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5kYSUyMGVhdGluZyUyMGJhbWJvb3xlbnwxfHx8fDE3NjEzMTI5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Ucz się bawiąc z naszymi pandami!",
      subtitle: "Gry językowe, wyzwania i konkursy czekają na Ciebie",
      cta: "Zobacz wyzwania",
      tab: "challenges"
    },
    {
      image: "https://images.unsplash.com/photo-1519181245277-cffeb31da2e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwbGFudGVybnN8ZW58MXx8fHwxNzYxMzEyOTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Słownik Polsko-Chiński zawsze pod ręką",
      subtitle: "Ponad 10,000 słów i wyrażeń z wymową i przykładami",
      cta: "Sprawdź słownik",
      tab: "dictionary"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  React.useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: BookOpen,
      title: "Interaktywne lekcje",
      description: "Ucz się z pomocą naszych wesołych pand na wszystkich poziomach trudności"
    },
    {
      icon: Trophy,
      title: "Wyzwania i konkursy",
      description: "Rywalizuj z innymi uczniami i zdobywaj nagrody"
    },
    {
      icon: Sparkles,
      title: "Śledź swoje postępy",
      description: "Monitoruj swoją naukę i celebruj osiągnięcia"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden bg-primary/10">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />
            <ImageWithFallback
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="container mx-auto px-4">
                <div className="max-w-2xl text-white">
                  <h1 className="text-3xl md:text-5xl lg:text-6xl mb-4 drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl mb-8 drop-shadow-md">
                    {slide.subtitle}
                  </p>
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground"
                    onClick={() => onTabChange(slide.tab)}
                  >
                    {slide.cta}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-primary" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-primary" />
        </button>

        {/* Slider Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-white w-8'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-primary">
            Dlaczego WokAndTalk?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nasza platforma łączy efektywną naukę z rozrywką, dzięki czemu język chiński stanie się Twoją pasją!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 md:p-12 text-white text-center">
          <div className="flex justify-center gap-4 mb-6">
            <span className="text-5xl">🐼</span>
            <span className="text-5xl">📚</span>
            <span className="text-5xl">🎮</span>
          </div>
          <h2 className="text-2xl md:text-3xl mb-4">
            Gotowy na przygodę z chińskim?
          </h2>
          <p className="mb-6 opacity-90">
            Dołącz do tysięcy zadowolonych użytkowników i zacznij mówić po chińsku już dziś!
          </p>
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-white/90"
            onClick={() => onTabChange('learn')}
          >
            Rozpocznij za darmo
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary/5 border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>Kontakt: walkandtalk@gmail.com</p>
          <p className="mt-2">© 2025 WokAndTalk. Naucz się chińskiego, zanim panda cię zje! 🐼</p>
        </div>
      </footer>
    </div>
  );
}
