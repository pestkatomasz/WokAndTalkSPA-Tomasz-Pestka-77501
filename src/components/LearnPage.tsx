import React from 'react';
import { BookOpen, Star, TrendingUp, Play, Lock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function LearnPage() {
  const [userProgress] = React.useState({
    beginner: 65,
    intermediate: 25,
    advanced: 5,
    currentStreak: 7,
    totalLessons: 45
  });

  const levels = [
    {
      id: 'beginner',
      title: 'Początkujący',
      subtitle: '初级 (Chūjí)',
      description: 'Idealne dla osób rozpoczynających naukę chińskiego',
      progress: userProgress.beginner,
      lessons: [
        { id: 1, title: 'Powitania i przedstawianie się', duration: '15 min', completed: true, panda: '🐼' },
        { id: 2, title: 'Liczby i liczenie', duration: '20 min', completed: true, panda: '🎋' },
        { id: 3, title: 'Kolory i przedmioty codzienne', duration: '18 min', completed: true, panda: '🐼' },
        { id: 4, title: 'Rodzina i relacje', duration: '22 min', completed: false, panda: '🎎' },
        { id: 5, title: 'Jedzenie i picie', duration: '25 min', completed: false, panda: '🍜', locked: false },
        { id: 6, title: 'Czas i data', duration: '20 min', completed: false, panda: '⏰', locked: true }
      ],
      color: 'from-green-400 to-green-600'
    },
    {
      id: 'intermediate',
      title: 'Średniozaawansowany',
      subtitle: '中级 (Zhōngjí)',
      description: 'Dla osób znających podstawy języka chińskiego',
      progress: userProgress.intermediate,
      lessons: [
        { id: 1, title: 'Zakupy i targowanie się', duration: '30 min', completed: true, panda: '🛍️' },
        { id: 2, title: 'Podróże i transport', duration: '28 min', completed: false, panda: '🚄' },
        { id: 3, title: 'Zdrowie i samopoczucie', duration: '32 min', completed: false, panda: '🏥' },
        { id: 4, title: 'Praca i edukacja', duration: '35 min', completed: false, panda: '📚', locked: true },
        { id: 5, title: 'Kultura i tradycje', duration: '40 min', completed: false, panda: '🏮', locked: true }
      ],
      color: 'from-blue-400 to-blue-600'
    },
    {
      id: 'advanced',
      title: 'Zaawansowany',
      subtitle: '高级 (Gāojí)',
      description: 'Dla zaawansowanych użytkowników języka chińskiego',
      progress: userProgress.advanced,
      lessons: [
        { id: 1, title: 'Biznes i negocjacje', duration: '45 min', completed: false, panda: '💼' },
        { id: 2, title: 'Literatura i poezja', duration: '50 min', completed: false, panda: '📖' },
        { id: 3, title: 'Polityka i społeczeństwo', duration: '48 min', completed: false, panda: '🏛️', locked: true },
        { id: 4, title: 'Idiomy i przysłowia', duration: '42 min', completed: false, panda: '🎭', locked: true }
      ],
      color: 'from-purple-400 to-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Progress Overview */}
        <div className="mb-8 bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 md:p-8 text-white">
          <div className="flex flex-col gap-6">
            <div className="text-center md:text-left">
              <h1 className="text-3xl mb-2">Twoje postępy w nauce</h1>
              <p className="opacity-90">Kontynuuj naukę, panda jest z Ciebie dumna! 🐼</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto md:mx-0 w-full">
              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader className="p-6">
                  <CardDescription className="text-white/80 text-center">Seria dni</CardDescription>
                  <CardTitle className="text-3xl text-center">{userProgress.currentStreak} dni 🔥</CardTitle>
                </CardHeader>
              </Card>
              <Card className="bg-white/10 border-white/20 text-white">
                <CardHeader className="p-6">
                  <CardDescription className="text-white/80 text-center">Ukończono</CardDescription>
                  <CardTitle className="text-3xl text-center">{userProgress.totalLessons} lekcji</CardTitle>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>

        {/* Level Tabs */}
        <Tabs defaultValue="beginner" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 h-auto p-2">
            {levels.map((level) => (
              <TabsTrigger key={level.id} value={level.id} className="flex flex-col gap-1 py-4 px-6">
                <span className="text-base">{level.title}</span>
                <span className="text-sm opacity-70">{level.subtitle}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {levels.map((level) => (
            <TabsContent key={level.id} value={level.id}>
              <div className="mb-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl mb-2">{level.title}</CardTitle>
                        <CardDescription>{level.description}</CardDescription>
                      </div>
                      <Badge variant="secondary" className="text-lg px-4 py-2">
                        {level.progress}%
                      </Badge>
                    </div>
                    <Progress value={level.progress} className="mt-4" />
                  </CardHeader>
                </Card>
              </div>

              <div className="grid gap-4">
                {level.lessons.map((lesson) => (
                  <Card
                    key={lesson.id}
                    className={`transition-all hover:shadow-lg ${
                      lesson.locked ? 'opacity-60' : 'hover:border-primary'
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="text-4xl">{lesson.panda}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg">Lekcja {lesson.id}: {lesson.title}</h3>
                            {lesson.completed && (
                              <Badge variant="default" className="bg-green-500">
                                ✓ Ukończono
                              </Badge>
                            )}
                            {lesson.locked && (
                              <Badge variant="secondary">
                                <Lock className="w-3 h-3 mr-1" />
                                Zablokowane
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{lesson.duration}</p>
                        </div>
                        <Button
                          disabled={lesson.locked}
                          className={lesson.completed ? 'bg-secondary hover:bg-secondary/90' : ''}
                        >
                          {lesson.locked ? (
                            <Lock className="w-4 h-4" />
                          ) : lesson.completed ? (
                            <>
                              <TrendingUp className="w-4 h-4 mr-2" />
                              Powtórz
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Rozpocznij
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Panda Encouragement */}
              <Card className="mt-6 bg-gradient-to-br from-accent/20 to-accent/10 border-accent/30">
                <CardContent className="p-6 text-center">
                  <div className="text-6xl mb-4">🐼</div>
                  <h3 className="text-xl mb-2">Świetna robota!</h3>
                  <p className="text-muted-foreground">
                    Każda lekcja przybliża Cię do mistrzostwa w języku chińskim. Panda wierzy w Ciebie!
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
