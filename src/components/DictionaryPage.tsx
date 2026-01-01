import React from 'react';
import { Search, Volume2, BookmarkPlus, Star } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function DictionaryPage() {
  const [searchQuery, setSearchQuery] = React.useState('');

  const categories = [
    { id: 'all', label: 'Wszystkie', emoji: '📚' },
    { id: 'basic', label: 'Podstawowe', emoji: '🎯' },
    { id: 'food', label: 'Jedzenie', emoji: '🍜' },
    { id: 'travel', label: 'Podróże', emoji: '✈️' },
    { id: 'business', label: 'Biznes', emoji: '💼' }
  ];

  const dictionaryEntries = [
    {
      chinese: '你好',
      pinyin: 'nǐ hǎo',
      polish: 'Cześć, Dzień dobry',
      category: 'basic',
      example: '你好，我叫马克。(Nǐ hǎo, wǒ jiào Mǎkè.) - Cześć, nazywam się Marek.',
      difficulty: 'beginner'
    },
    {
      chinese: '谢谢',
      pinyin: 'xièxie',
      polish: 'Dziękuję',
      category: 'basic',
      example: '谢谢你的帮助。(Xièxie nǐ de bāngzhù.) - Dziękuję za pomoc.',
      difficulty: 'beginner'
    },
    {
      chinese: '饺子',
      pinyin: 'jiǎozi',
      polish: 'Pierogi (chińskie)',
      category: 'food',
      example: '我喜欢吃饺子。(Wǒ xǐhuan chī jiǎozi.) - Lubię jeść pierogi.',
      difficulty: 'beginner'
    },
    {
      chinese: '熊猫',
      pinyin: 'xióngmāo',
      polish: 'Panda',
      category: 'basic',
      example: '熊猫很可爱。(Xióngmāo hěn kě\'ài.) - Panda jest bardzo urocza.',
      difficulty: 'beginner',
      featured: true
    },
    {
      chinese: '机场',
      pinyin: 'jīchǎng',
      polish: 'Lotnisko',
      category: 'travel',
      example: '我们去机场吧。(Wǒmen qù jīchǎng ba.) - Chodźmy na lotnisko.',
      difficulty: 'intermediate'
    },
    {
      chinese: '会议',
      pinyin: 'huìyì',
      polish: 'Spotkanie, konferencja',
      category: 'business',
      example: '明天有一个重要的会议。(Míngtiān yǒu yīgè zhòngyào de huìyì.) - Jutro jest ważne spotkanie.',
      difficulty: 'intermediate'
    },
    {
      chinese: '学习',
      pinyin: 'xuéxí',
      polish: 'Uczyć się',
      category: 'basic',
      example: '我每天学习中文。(Wǒ měitiān xuéxí zhōngwén.) - Każdego dnia uczę się chińskiego.',
      difficulty: 'beginner'
    },
    {
      chinese: '火车站',
      pinyin: 'huǒchēzhàn',
      polish: 'Dworzec kolejowy',
      category: 'travel',
      example: '火车站在哪里？(Huǒchēzhàn zài nǎlǐ?) - Gdzie jest dworzec?',
      difficulty: 'beginner'
    }
  ];

  const filteredEntries = dictionaryEntries.filter(entry =>
    entry.chinese.includes(searchQuery) ||
    entry.pinyin.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.polish.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const playPronunciation = () => {
    // Mock pronunciation function
    console.log('Playing pronunciation...');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl mb-2 text-primary">Słownik Polsko-Chiński</h1>
          <p className="text-muted-foreground">
            Ponad 10,000 słów i wyrażeń z wymową i przykładami użycia 🐼
          </p>
        </div>

        {/* Search Bar */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Wyszukaj po chińsku, pinyin lub po polsku..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>
          </CardContent>
        </Card>

        {/* Categories */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto">
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.id} className="gap-2">
                <span>{category.emoji}</span>
                <span>{category.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid gap-4">
                {filteredEntries
                  .filter(entry => category.id === 'all' || entry.category === category.id)
                  .map((entry, index) => (
                    <Card
                      key={index}
                      className={`transition-all hover:shadow-lg hover:border-primary ${
                        entry.featured ? 'border-accent border-2' : ''
                      }`}
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <CardTitle className="text-3xl text-primary">
                                {entry.chinese}
                              </CardTitle>
                              {entry.featured && (
                                <Badge variant="secondary" className="bg-accent text-accent-foreground">
                                  <Star className="w-3 h-3 mr-1" />
                                  Popularne
                                </Badge>
                              )}
                            </div>
                            <CardDescription className="text-lg mb-1">
                              {entry.pinyin}
                            </CardDescription>
                            <p className="text-lg">{entry.polish}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={playPronunciation}
                            >
                              <Volume2 className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="outline"
                            >
                              <BookmarkPlus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-muted p-4 rounded-lg">
                          <p className="text-sm text-muted-foreground mb-1">Przykład użycia:</p>
                          <p>{entry.example}</p>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Badge variant="outline">{entry.difficulty}</Badge>
                          <Badge variant="outline">{entry.category}</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Panda Helper */}
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">🐼📖</div>
            <h3 className="text-xl mb-2">Wskazówka od pandy!</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Zapisuj nowe słówka i powtarzaj je regularnie. Panda poleca powtórki co najmniej 3 razy dziennie dla najlepszych rezultatów!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
