import React from 'react';
import { Trophy, Users, Calendar, Medal, Gift } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';

export function ContestsPage() {
  const activeContests = [
    {
      id: 1,
      title: 'Miesiąc Pand - Wielki Konkurs',
      description: 'Zdobądź jak najwięcej punktów w październiku i wygraj kurs premium!',
      participants: 2847,
      prize: 'Roczny dostęp Premium + certyfikat',
      endDate: '31 Października 2025',
      emoji: '🐼',
      timeLeft: '7 dni',
      status: 'active',
      yourRank: 42,
      yourPoints: 1580
    },
    {
      id: 2,
      title: 'Bambusowa Liga',
      description: 'Tygodniowy turniej tłumaczeń - rywalizuj z najlepszymi!',
      participants: 1256,
      prize: '500 punktów bonusowych',
      endDate: '27 Października 2025',
      emoji: '🎋',
      timeLeft: '3 dni',
      status: 'active',
      yourRank: 15,
      yourPoints: 890
    },
    {
      id: 3,
      title: 'Quiz Master Championship',
      description: 'Odpowiedz na 100 pytań quizowych i wygraj ekskluzywne nagrody',
      participants: 3421,
      prize: 'Gadżety WokAndTalk',
      endDate: '5 Listopada 2025',
      emoji: '🎯',
      timeLeft: '12 dni',
      status: 'active',
      yourRank: 128,
      yourPoints: 450
    }
  ];

  const upcomingContests = [
    {
      id: 1,
      title: 'Chiński Nowy Rok 2026',
      description: 'Specjalny konkurs z okazji Chińskiego Nowego Roku',
      startDate: '1 Lutego 2026',
      prize: 'Wyjazd do Chin dla zwycięzcy!',
      emoji: '🧧'
    },
    {
      id: 2,
      title: 'Panda Speed Challenge',
      description: 'Najszybsze tłumaczenie w historii platformy',
      startDate: '15 Listopada 2025',
      prize: '1000 punktów premium',
      emoji: '⚡'
    }
  ];

  const leaderboard = [
    { rank: 1, name: 'PandaMaster2024', points: 5420, avatar: '🥇', streak: 45 },
    { rank: 2, name: 'ChineseDragon', points: 5180, avatar: '🥈', streak: 38 },
    { rank: 3, name: 'BambooWarrior', points: 4950, avatar: '🥉', streak: 42 },
    { rank: 4, name: 'MandarinPro', points: 4720, avatar: '🐉', streak: 35 },
    { rank: 5, name: 'WokLover', points: 4510, avatar: '🍜', streak: 30 },
    { rank: 6, name: 'TeaTime中文', points: 4320, avatar: '🍵', streak: 28 },
    { rank: 7, name: 'LuckyPanda', points: 4180, avatar: '🎋', streak: 25 },
    { rank: 8, name: 'GreatWallClimber', points: 3990, avatar: '🏯', streak: 22 }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl mb-2 text-primary">Konkursy</h1>
          <p className="text-muted-foreground">
            Rywalizuj z innymi uczniami i zdobywaj wspaniałe nagrody! 🏆
          </p>
        </div>

        {/* Active Contests */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Trophy className="w-6 h-6 text-accent" />
            <h2 className="text-2xl text-primary">Aktywne konkursy</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {activeContests.map((contest) => (
              <Card key={contest.id} className="hover:shadow-lg transition-all hover:border-primary border-2">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-5xl">{contest.emoji}</div>
                    <Badge className="bg-green-500">Aktywny</Badge>
                  </div>
                  <CardTitle className="text-xl">{contest.title}</CardTitle>
                  <CardDescription>{contest.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-muted p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Twoja pozycja</span>
                        <Badge variant="secondary" className="text-lg">
                          #{contest.yourRank}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Twoje punkty</span>
                        <span className="text-lg text-accent">{contest.yourPoints} pkt</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <span>Uczestnicy</span>
                        </div>
                        <span>{contest.participants.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span>Kończy się</span>
                        </div>
                        <span>{contest.timeLeft}</span>
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Gift className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                          <span>Nagroda</span>
                        </div>
                        <span className="text-right">{contest.prize}</span>
                      </div>
                    </div>
                    <Button className="w-full">Zobacz szczegóły</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Medal className="w-6 h-6 text-accent" />
            <h2 className="text-2xl text-primary">Tabela liderów - Miesiąc Pand</h2>
          </div>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {leaderboard.map((entry) => (
                  <div
                    key={entry.rank}
                    className={`p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors ${
                      entry.rank <= 3 ? 'bg-accent/5' : ''
                    }`}
                  >
                    <div className="w-12 text-center">
                      {entry.rank <= 3 ? (
                        <span className="text-3xl">{entry.avatar}</span>
                      ) : (
                        <span className="text-lg text-muted-foreground">#{entry.rank}</span>
                      )}
                    </div>
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {entry.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span>{entry.name}</span>
                        {entry.rank <= 3 && (
                          <Badge variant="secondary" className="text-xs">Top 3</Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Seria: {entry.streak} dni 🔥
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg text-accent">{entry.points.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">punktów</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Contests */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="w-6 h-6 text-primary" />
            <h2 className="text-2xl text-primary">Nadchodzące konkursy</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingContests.map((contest) => (
              <Card key={contest.id} className="hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="text-5xl">{contest.emoji}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <CardTitle className="text-xl">{contest.title}</CardTitle>
                        <Badge variant="outline">Wkrótce</Badge>
                      </div>
                      <CardDescription>{contest.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Start:</span>
                      <span>{contest.startDate}</span>
                    </div>
                    <div className="flex items-start justify-between text-sm gap-2">
                      <span className="text-muted-foreground">Nagroda:</span>
                      <span className="text-right text-accent">{contest.prize}</span>
                    </div>
                    <Button variant="outline" className="w-full">
                      Powiadom mnie
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Panda Encouragement */}
        <Card className="bg-gradient-to-br from-primary to-primary/80 text-white">
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">🐼🏆🎉</div>
            <h3 className="text-2xl mb-2">Daj z siebie wszystko!</h3>
            <p className="max-w-2xl mx-auto opacity-90">
              Każdy konkurs to szansa na zdobycie wspaniałych nagród i udowodnienie swojej wiedzy. Panda wierzy w Twój sukces!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
