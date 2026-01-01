import React from 'react';
import { Zap, Trophy, Target, Clock, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export function ChallengesPage() {
  const dailyChallenges = [
    {
      id: 1,
      title: 'Mistrz powitań',
      description: 'Powtórz 10 form powitań po chińsku',
      progress: 7,
      total: 10,
      reward: 50,
      timeLeft: '2h 30min',
      emoji: '👋',
      difficulty: 'easy'
    },
    {
      id: 2,
      title: 'Liczby bez granic',
      description: 'Ćwicz liczenie od 1 do 100',
      progress: 45,
      total: 100,
      reward: 75,
      timeLeft: '5h 15min',
      emoji: '🔢',
      difficulty: 'medium'
    },
    {
      id: 3,
      title: 'Speedy panda',
      description: 'Przetłumacz 20 zdań w mniej niż 5 minut',
      progress: 0,
      total: 20,
      reward: 100,
      timeLeft: '8h 45min',
      emoji: '⚡',
      difficulty: 'hard'
    }
  ];

  const weeklyChallenges = [
    {
      id: 1,
      title: 'Seria tygodniowa',
      description: 'Ucz się przez 7 dni z rzędu',
      progress: 5,
      total: 7,
      reward: 250,
      daysLeft: 2,
      emoji: '🔥',
      status: 'in-progress'
    },
    {
      id: 2,
      title: 'Mistrz słownictwa',
      description: 'Naucz się 100 nowych słów w tym tygodniu',
      progress: 67,
      total: 100,
      reward: 300,
      daysLeft: 3,
      emoji: '📚',
      status: 'in-progress'
    },
    {
      id: 3,
      title: 'Perfekcjonista',
      description: 'Zdobądź 100% w 5 lekcjach',
      progress: 3,
      total: 5,
      reward: 350,
      daysLeft: 4,
      emoji: '⭐',
      status: 'in-progress'
    }
  ];

  const games = [
    {
      id: 1,
      title: 'Memory z pandą',
      description: 'Dopasuj chińskie znaki do ich tłumaczeń',
      image: '🎴',
      players: '1,234',
      difficulty: 'Łatwy',
      color: 'from-green-400 to-green-600'
    },
    {
      id: 2,
      title: 'Wyścig bambusowy',
      description: 'Wyścig na czas - tłumacz jak najszybciej!',
      image: '🎋',
      players: '2,156',
      difficulty: 'Średni',
      color: 'from-blue-400 to-blue-600'
    },
    {
      id: 3,
      title: 'Panda Quiz',
      description: 'Odpowiedz na pytania i zbieraj punkty',
      image: '🐼',
      players: '3,891',
      difficulty: 'Łatwy',
      color: 'from-purple-400 to-purple-600'
    },
    {
      id: 4,
      title: 'Chiński Scrabble',
      description: 'Układaj słowa z chińskich znaków',
      image: '🀄',
      players: '987',
      difficulty: 'Trudny',
      color: 'from-red-400 to-red-600'
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-500';
      case 'medium':
        return 'bg-blue-500';
      case 'hard':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl mb-2 text-primary">Wyzwania i Gry</h1>
          <p className="text-muted-foreground">
            Testuj swoją wiedzę, zdobywaj nagrody i baw się z pandą! 🐼🎮
          </p>
        </div>

        {/* Daily Challenges */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="w-6 h-6 text-accent" />
            <h2 className="text-2xl text-primary">Dzienne wyzwania</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {dailyChallenges.map((challenge) => (
              <Card key={challenge.id} className="hover:shadow-lg transition-all hover:border-primary">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-5xl">{challenge.emoji}</div>
                    <Badge className={getDifficultyColor(challenge.difficulty)}>
                      {challenge.difficulty}
                    </Badge>
                  </div>
                  <CardTitle>{challenge.title}</CardTitle>
                  <CardDescription>{challenge.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Postęp</span>
                        <span>{challenge.progress}/{challenge.total}</span>
                      </div>
                      <Progress value={(challenge.progress / challenge.total) * 100} />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{challenge.timeLeft}</span>
                      </div>
                      <div className="flex items-center gap-1 text-accent">
                        <Trophy className="w-4 h-4" />
                        <span>{challenge.reward} pkt</span>
                      </div>
                    </div>
                    <Button className="w-full">
                      {challenge.progress > 0 ? 'Kontynuuj' : 'Rozpocznij'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Weekly Challenges */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Target className="w-6 h-6 text-primary" />
            <h2 className="text-2xl text-primary">Wyzwania tygodniowe</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {weeklyChallenges.map((challenge) => (
              <Card key={challenge.id} className="hover:shadow-lg transition-all hover:border-primary border-2">
                <CardHeader>
                  <div className="text-5xl mb-2">{challenge.emoji}</div>
                  <CardTitle>{challenge.title}</CardTitle>
                  <CardDescription>{challenge.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Postęp</span>
                        <span>{challenge.progress}/{challenge.total}</span>
                      </div>
                      <Progress value={(challenge.progress / challenge.total) * 100} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Pozostało: {challenge.daysLeft} dni
                      </span>
                      <div className="flex items-center gap-1 text-accent">
                        <Trophy className="w-4 h-4" />
                        <span>{challenge.reward} pkt</span>
                      </div>
                    </div>
                    {challenge.progress === challenge.total ? (
                      <Button className="w-full bg-green-500 hover:bg-green-600">
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Ukończono!
                      </Button>
                    ) : (
                      <Button className="w-full" variant="outline">
                        Kontynuuj
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Games Section */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <span className="text-3xl">🎮</span>
            <h2 className="text-2xl text-primary">Gry językowe</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {games.map((game) => (
              <Card key={game.id} className="hover:shadow-xl transition-all hover:scale-105 cursor-pointer">
                <CardHeader className="text-center">
                  <div className={`w-full h-32 bg-gradient-to-br ${game.color} rounded-lg flex items-center justify-center mb-4`}>
                    <span className="text-6xl">{game.image}</span>
                  </div>
                  <CardTitle>{game.title}</CardTitle>
                  <CardDescription>{game.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Gracze:</span>
                      <span>{game.players}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Poziom:</span>
                      <Badge variant="outline">{game.difficulty}</Badge>
                    </div>
                    <Button className="w-full">Graj teraz</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Panda Motivation */}
        <Card className="mt-12 bg-gradient-to-br from-accent/20 to-accent/10 border-accent/30">
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">🐼🏆</div>
            <h3 className="text-2xl mb-2">Jesteś mistrzem!</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Im więcej wyzwań ukończysz, tym więcej punktów zdobędziesz. Panda jest z Ciebie dumna i wierzy, że możesz osiągnąć jeszcze więcej!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
