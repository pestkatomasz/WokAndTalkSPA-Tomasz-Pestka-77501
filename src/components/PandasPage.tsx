import React from 'react';
import { Heart, Share2, MessageCircle, Download } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PandasPage() {
  const [likes, setLikes] = React.useState<Record<number, number>>({
    1: 234,
    2: 567,
    3: 892,
    4: 445,
    5: 678,
    6: 321,
    7: 789,
    8: 456
  });

  const [likedPosts, setLikedPosts] = React.useState<Set<number>>(new Set());

  const handleLike = (id: number) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
        setLikes(prevLikes => ({ ...prevLikes, [id]: prevLikes[id] - 1 }));
      } else {
        newSet.add(id);
        setLikes(prevLikes => ({ ...prevLikes, [id]: prevLikes[id] + 1 }));
      }
      return newSet;
    });
  };

  const pandaPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1599951420058-5ec049a03e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcGFuZGElMjBjYXJ0b29ufGVufDF8fHx8MTc2MTMxMjk2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      caption: 'Kiedy w końcu zrozumiesz różnicę między 四 (sì) i 十 (shí) 😄',
      comments: 23,
      lesson: 'Liczby w chińskim'
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1610494514312-43c7a9ee9276?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5kYSUyMGVhdGluZyUyMGJhbWJvb3xlbnwxfHx8fDE3NjEzMTI5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: 'Motywacja do nauki: "吃饭了吗？" (Zjadłeś już?) - najważniejsze pytanie po chińsku! 🍜',
      comments: 45,
      lesson: 'Jedzenie i picie'
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1728132875134-12bd0ae5bc84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5kYSUyMGxlYXJuaW5nfGVufDF8fHx8MTc2MTMxMjk2OHww&ixlib=rb-4.1.0&q=80&w=1080",
      caption: 'POV: Próbujesz napisać swoje pierwsze zdanie po chińsku 📝✨',
      comments: 67,
      lesson: 'Pisanie znaków'
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1667070716046-ac91a440c4f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdW5ueSUyMHBhbmRhfGVufDF8fHx8MTc2MTMxMjk2OHww&ixlib=rb-4.1.0&q=80&w=1080",
      caption: 'Ja: "Znam już 500 słów po chińsku!" Panda: "Wspaniale, tylko 49,500 do opanowania!" 🤣',
      comments: 89,
      lesson: 'Motywacja'
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1599951420058-5ec049a03e20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcGFuZGElMjBjYXJ0b29ufGVufDF8fHx8MTc2MTMxMjk2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      caption: 'Ten moment gdy w końcu wymówisz "谢谢" (xièxie) bez akcent polskiego! 🎉',
      comments: 34,
      lesson: 'Wymowa'
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1610494514312-43c7a9ee9276?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5kYSUyMGVhdGluZyUyMGJhbWJvb3xlbnwxfHx8fDE3NjEzMTI5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: 'Bambusowa przerwa po intensywnej sesji nauki! Pamiętaj o odpoczynku 😊🎋',
      comments: 28,
      lesson: 'Przerwy w nauce'
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1531021713651-fdd4ac075ac1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW1ib28lMjBmb3Jlc3R8ZW58MXx8fHwxNzYxMzEyOTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: 'Miejsce mojej inspiracji do nauki - bambusowy las w Chinach 🎋🌿',
      comments: 52,
      lesson: 'Kultura chińska'
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1519181245277-cffeb31da2e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwbGFudGVybnN8ZW58MXx8fHwxNzYxMzEyOTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: 'Nowy Rok Chiński zbliża się! Czas nauczyć się: "新年快乐" (Xīnnián kuàilè) - Szczęśliwego Nowego Roku! 🧧',
      comments: 76,
      lesson: 'Święta i tradycje'
    }
  ];

  const funFacts = [
    {
      emoji: '🐼',
      title: 'Fakt pandowy #1',
      text: 'Panda wielka zjada dziennie około 12-38 kg bambusa! To jak czytać 100 stron podręcznika chińskiego dziennie 📚'
    },
    {
      emoji: '🎋',
      title: 'Fakt pandowy #2',
      text: 'Znak chiński dla pandy (熊猫 xióngmāo) dosłownie znaczy "niedźwiedź-kot"! Urocze, prawda?'
    },
    {
      emoji: '🇨🇳',
      title: 'Fakt pandowy #3',
      text: 'W języku chińskim jest około 50,000 znaków, ale tylko 3,000-4,000 jest używanych na co dzień. Masz to!'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl mb-2 text-primary">Śmieszne Pandy</h1>
          <p className="text-muted-foreground">
            Relaksuj się z naszymi pandami i ucz się bawiąc! 🐼😄
          </p>
        </div>

        {/* Fun Facts Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {funFacts.map((fact, index) => (
            <Card key={index} className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <div className="text-5xl mb-3">{fact.emoji}</div>
                <h3 className="mb-2">{fact.title}</h3>
                <p className="text-sm text-muted-foreground">{fact.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Panda Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pandaPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-xl transition-all overflow-hidden group">
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <p className="text-sm mb-2">{post.caption}</p>
                  <div className="inline-block bg-accent/90 text-accent-foreground px-2 py-1 rounded text-xs">
                    {post.lesson}
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLike(post.id)}
                      className={likedPosts.has(post.id) ? 'text-red-500' : ''}
                    >
                      <Heart
                        className="w-5 h-5 mr-1"
                        fill={likedPosts.has(post.id) ? 'currentColor' : 'none'}
                      />
                      {likes[post.id]}
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MessageCircle className="w-5 h-5 mr-1" />
                      {post.comments}
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Share2 className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <Card className="mt-12 bg-gradient-to-br from-primary to-primary/80 text-white">
          <CardContent className="p-8 text-center">
            <div className="flex justify-center gap-3 mb-4">
              <span className="text-5xl">🐼</span>
              <span className="text-5xl">😄</span>
              <span className="text-5xl">🎉</span>
            </div>
            <h2 className="text-2xl mb-3">Baw się i ucz razem z pandami!</h2>
            <p className="mb-6 opacity-90 max-w-2xl mx-auto">
              Nauka nie musi być nudna! Sprawdź nasze śmieszne memy, cytaty i ciekawostki o pandach i języku chińskim. Nowa porcja humoru codziennie! 🎋
            </p>
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              Śledź nas na social media
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
