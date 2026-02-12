import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-cyan-500/20">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-cyan-400 font-bold text-xl tracking-widest">PING</div>
        <nav className="flex items-center gap-6">
          <a href="/" className="text-white hover:text-cyan-400 transition-colors duration-300">Home</a>
          <a href="/notifications" className="text-white hover:text-cyan-400 transition-colors duration-300">
            <Icon name="Bell" className="w-5 h-5" />
          </a>
          <a href="/settings" className="text-white hover:text-cyan-400 transition-colors duration-300">
            <Icon name="Settings" className="w-5 h-5" />
          </a>
        </nav>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black border-t border-cyan-500/20 mt-24">
      <div className="container mx-auto px-4 py-8 text-center text-gray-500">
        <p className="font-mono text-sm">© 2024 PING NETWORK // VOID PROTOCOL</p>
      </div>
    </footer>
  );
};

const ProfileRing = ({ user, isOnline }) => {
  return (
    <div className="relative w-48 h-48 mx-auto mb-8">
      {/* Outer neon ring */}
      <div className="absolute inset-0 rounded-full border-4 border-cyan-400 animate-pulse" />
      <div className="absolute inset-2 rounded-full border-2 border-purple-500 animate-ping" />
      
      {/* Profile image */}
      <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-black">
        <img
          src={`https://images.unsplash.com/photo-${user.avatarId}?w=192&h=192&fit=crop&auto=format`}
          alt={user.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/192x192/1a1a2e/eaeaea?text=P';
          }}
        />
      </div>
      
      {/* Online indicator */}
      {isOnline && (
        <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-400 rounded-full border-4 border-black animate-pulse" />
      )}
    </div>
  );
};

const StatCard = ({ icon, label, value, change, color = 'cyan' }) => {
  const colors = {
    cyan: 'border-cyan-500 text-cyan-400 shadow-cyan-500/20',
    purple: 'border-purple-500 text-purple-400 shadow-purple-500/20',
    orange: 'border-orange-500 text-orange-400 shadow-orange-500/20',
    pink: 'border-pink-500 text-pink-400 shadow-pink-500/20',
  };

  return (
    <div className={`bg-gray-900/50 backdrop-blur-md border-2 ${colors[color]} rounded-none p-6 hover:scale-105 transition-all duration-300`}>
      <div className="flex items-center justify-between mb-4">
        <Icon name={icon} className="w-8 h-8" />
        {change && (
          <span className={`text-xs font-mono px-2 py-1 rounded-none ${
            change > 0 ? 'bg-green-500/20 text-green-300 border border-green-500' : 'bg-red-500/20 text-red-300 border border-red-500'
          }`}>
            {change > 0 ? '+' : ''}{change}%
          </span>
        )}
      </div>
      <div className="mb-2">
        <p className="text-3xl font-bold font-mono">{value.toLocaleString()}</p>
        <p className="text-gray-400 font-mono text-sm">{label}</p>
      </div>
    </div>
  );
};

const FlexCard = ({ card, onSelect }) => {
  const rarityColors = {
    common: 'border-gray-500 shadow-gray-500/20',
    rare: 'border-blue-500 shadow-blue-500/30',
    epic: 'border-purple-500 shadow-purple-500/40',
    legendary: 'border-orange-500 shadow-orange-500/50',
    mythic: 'border-pink-500 shadow-pink-500/60',
  };

  const glowIntensity = {
    common: '',
    rare: 'hover:shadow-blue-500/40',
    epic: 'hover:shadow-purple-500/50',
    legendary: 'hover:shadow-orange-500/60',
    mythic: 'hover:shadow-pink-500/70',
  };

  return (
    <div
      className={`relative bg-gray-900/50 backdrop-blur-md border-2 ${rarityColors[card.rarity]} rounded-none p-4 hover:scale-110 transition-all duration-300 cursor-pointer group ${glowIntensity[card.rarity]}`}
      onClick={() => onSelect(card)}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between mb-3">
        <span className={`px-2 py-1 text-xs font-mono border ${
          card.rarity === 'common' ? 'bg-gray-500/20 text-gray-300 border-gray-500' :
          card.rarity === 'rare' ? 'bg-blue-500/20 text-blue-300 border-blue-500' :
          card.rarity === 'epic' ? 'bg-purple-500/20 text-purple-300 border-purple-500' :
          card.rarity === 'legendary' ? 'bg-orange-500/20 text-orange-300 border-orange-500' :
          'bg-pink-500/20 text-pink-300 border-pink-500'
        }`}>
          {card.rarity.toUpperCase()}
        </span>
        <div className="flex items-center gap-1">
          <Icon name="Star" className="w-4 h-4 text-yellow-400" />
          <span className="text-white font-mono text-sm">{card.power}</span>
        </div>
      </div>

      {/* Card Image */}
      <div className="relative mb-3 overflow-hidden rounded-none">
        <img
          src={`https://images.unsplash.com/photo-${card.imageId}?w=200&h=120&fit=crop&auto=format`}
          alt={card.name}
          className="w-full h-24 object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/200x120/1a1a2e/eaeaea?text=Card';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      {/* Card Details */}
      <h4 className="text-white font-mono font-bold text-sm mb-2">{card.name}</h4>
      <p className="text-gray-400 font-mono text-xs mb-3">{card.description}</p>
      
      {/* Card Stats */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Icon name="Award" className="w-3 h-3 text-cyan-400" />
          <span className="text-gray-300 font-mono">{card.category}</span>
        </div>
        <span className="text-gray-500 font-mono">#{card.number}</span>
      </div>
    </div>
  );
};

const BadgeCard = ({ badge }) => {
  return (
    <div className="relative bg-gray-900/50 backdrop-blur-md border-2 border-yellow-500/30 rounded-none p-4 hover:scale-105 transition-all duration-300 group">
      {/* Badge Icon */}
      <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
        <Icon name={badge.icon} className="w-8 h-8 text-black" />
      </div>
      
      {/* Badge Details */}
      <h4 className="text-white font-mono font-bold text-sm text-center mb-2">{badge.name}</h4>
      <p className="text-gray-400 font-mono text-xs text-center mb-3">{badge.description}</p>
      
      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-400 font-mono mb-1">
          <span>Progress</span>
          <span>{badge.progress}%</span>
        </div>
        <div className="w-full bg-gray-800 h-2 rounded-none overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-none transition-all duration-500"
            style={{ width: `${badge.progress}%` }}
          />
        </div>
      </div>
      
      {/* Unlock Date */}
      <p className="text-center text-xs text-gray-500 font-mono">
        Unlocked {badge.unlockedAt}
      </p>
    </div>
  );
};

const MemoryCard = ({ memory }) => {
  return (
    <div className="relative bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-4 hover:border-cyan-400/40 transition-all duration-300 group">
      {/* Memory Image */}
      <div className="relative mb-4 overflow-hidden rounded-none">
        <img
          src={`https://images.unsplash.com/photo-${memory.imageId}?w=300&h=200&fit=crop&auto=format`}
          alt={memory.title}
          className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/300x200/1a1a2e/eaeaea?text=Memory';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-2 left-2">
          <span className="text-white font-mono text-xs">{memory.month}</span>
        </div>
      </div>
      
      {/* Memory Details */}
      <h4 className="text-white font-mono font-bold text-sm mb-2">{memory.title}</h4>
      <p className="text-gray-400 font-mono text-xs mb-3">{memory.description}</p>
      
      {/* Memory Stats */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Icon name="Heart" className="w-3 h-3 text-pink-400" />
          <span className="text-gray-300 font-mono">{memory.likes}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="MessageCircle" className="w-3 h-3 text-cyan-400" />
          <span className="text-gray-300 font-mono">{memory.comments}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Share2" className="w-3 h-3 text-green-400" />
          <span className="text-gray-300 font-mono">{memory.shares}</span>
        </div>
      </div>
    </div>
  );
};

const StatCounter = ({ value, label, color = 'cyan' }) => {
  const [currentValue, setCurrentValue] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentValue(prev => {
        const diff = value - prev;
        if (Math.abs(diff) < 1) return value;
        return prev + diff * 0.1;
      });
    }, 50);
    
    return () => clearInterval(timer);
  }, [value]);

  const colors = {
    cyan: 'text-cyan-400',
    purple: 'text-purple-400',
    orange: 'text-orange-400',
    pink: 'text-pink-400',
  };

  return (
    <div className="text-center">
      <p className={`text-3xl font-bold font-mono ${colors[color]}`}>
        {Math.floor(currentValue).toLocaleString()}
      </p>
      <p className="text-gray-400 font-mono text-xs">{label}</p>
    </div>
  );
};

export default function Profile() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [flexCards, setFlexCards] = useState([]);
  const [badges, setBadges] = useState([]);
  const [memories, setMemories] = useState([]);
  const [socialStreak, setSocialStreak] = useState(0);
  const [selectedCard, setSelectedCard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: connect API endpoints
    // /api/users/profile
    // /api/users/stats
    // /api/flex-cards/mine
    // /api/badges/mine

    setTimeout(() => {
      const mockUser = {
        id: 1,
        name: 'Alex Chen',
        handle: '@voidrunner',
        avatarId: '1497366216548-37526070297c',
        bio: 'Digital nomad | Code alchemist | Neon dreamer',
        location: 'Cyber City',
        website: 'void.tech',
        joined: '2023',
        isOnline: true,
      };

      const mockStats = {
        pingsCreated: 342,
        pingsJoined: 1284,
        impactScore: 8947,
        followers: 1847,
        following: 523,
        impactChange: 12,
        createdChange: 8,
        joinedChange: -3,
        followersChange: 15,
      };

      const mockFlexCards = [
        {
          id: 1,
          name: 'Neon Pioneer',
          description: 'First to adopt new features',
          rarity: 'legendary',
          power: 95,
          category: 'Innovation',
          number: 42,
          imageId: '1551288049-bebda4e38f71',
        },
        {
          id: 2,
          name: 'Social Butterfly',
          description: 'Connected with 1000+ users',
          rarity: 'epic',
          power: 87,
          category: 'Social',
          number: 156,
          imageId: '1522071820081-009f0129c71c',
        },
        {
          id: 3,
          name: 'Code Ninja',
          description: 'Completed 50+ tech challenges',
          rarity: 'rare',
          power: 78,
          category: 'Tech',
          number: 234,
          imageId: '1461749280684-dccba630e2f6',
        },
        {
          id: 4,
          name: 'Night Owl',
          description: 'Active during late hours',
          rarity: 'common',
          power: 65,
          category: 'Lifestyle',
          number: 567,
          imageId: '1452587925148-ce544e77e70d',
        },
        {
          id: 5,
          name: 'Trend Setter',
          description: 'Started 10+ viral trends',
          rarity: 'mythic',
          power: 99,
          category: 'Influence',
          number: 7,
          imageId: '1513364776144-60967b0f800f',
        },
      ];

      const mockBadges = [
        {
          id: 1,
          name: 'First Ping',
          description: 'Created your first Ping',
          icon: 'Zap',
          progress: 100,
          unlockedAt: 'Jan 2024',
        },
        {
          id: 2,
          name: 'Social Magnet',
          description: 'Reached 1000 followers',
          icon: 'Users',
          progress: 100,
          unlockedAt: 'Mar 2024',
        },
        {
          id: 3,
          name: 'Night Rider',
          description: 'Active for 30 consecutive nights',
          icon: 'Moon',
          progress: 85,
          unlockedAt: 'In Progress',
        },
      ];

      const mockMemories = [
        {
          id: 1,
          title: 'First Viral Ping',
          description: 'Reached 10K interactions in one night',
          month: 'March 2024',
          imageId: '1551288049-bebda4e38f71',
          likes: 2847,
          comments: 156,
          shares: 89,
        },
        {
          id: 2,
          title: 'Cell Creation Milestone',
          description: 'Founded the Code Ninjas cell',
          month: 'February 2024',
          imageId: '1461749280684-dccba630e2f6',
          likes: 1234,
          comments: 78,
          shares: 45,
        },
        {
          id: 3,
          title: 'Hackathon Victory',
          description: 'Won first place in City Hack 2024',
          month: 'January 2024',
          imageId: '1513364776144-60967b0f800f',
          likes: 3456,
          comments: 234,
          shares: 123,
        },
      ];

      setUser(mockUser);
      setStats(mockStats);
      setFlexCards(mockFlexCards);
      setBadges(mockBadges);
      setMemories(mockMemories);
      setSocialStreak(47);
      setIsLoading(false);
    }, 1500);
  }, []);

  const handleCardSelect = (card) => {
    setSelectedCard(card);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white font-mono">
        <Header />
        <main className="container mx-auto px-4 pt-24 pb-12">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-cyan-400 font-mono">Loading profile...</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Profile Ring */}
          <section className="text-center mb-16">
            <ProfileRing user={user} isOnline={user.isOnline} />
            <h1 className="text-4xl md:text-6xl font-bold text-cyan-400 mb-2">{user.name}</h1>
            <p className="text-xl text-gray-400 font-mono mb-2">{user.handle}</p>
            <p className="text-gray-300 font-mono mb-4">{user.bio}</p>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-400 font-mono">
              <span className="flex items-center gap-2">
                <Icon name="MapPin" className="w-4 h-4" />
                {user.location}
              </span>
              <span className="flex items-center gap-2">
                <Icon name="Calendar" className="w-4 h-4" />
                Joined {user.joined}
              </span>
              <span className="flex items-center gap-2">
                <Icon name="Globe" className="w-4 h-4" />
                {user.website}
              </span>
            </div>
          </section>

          {/* Reputation Stats */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-cyan-400 mb-8 text-center">REPUTATION STATS</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard 
                icon="Zap" 
                label="IMPACT SCORE" 
                value={stats.impactScore} 
                change={stats.impactChange}
                color="cyan"
              />
              <StatCard 
                icon="PlusCircle" 
                label="PINGS CREATED" 
                value={stats.pingsCreated} 
                change={stats.createdChange}
                color="purple"
              />
              <StatCard 
                icon="Users" 
                label="PINGS JOINED" 
                value={stats.pingsJoined} 
                change={stats.joinedChange}
                color="orange"
              />
              <StatCard 
                icon="Heart" 
                label="FOLLOWERS" 
                value={stats.followers} 
                change={stats.followersChange}
                color="pink"
              />
            </div>
          </section>

          {/* Social Streak */}
          <section className="mb-16">
            <div className="bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 border border-cyan-500/30 rounded-none p-8 text-center">
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">SOCIAL STREAK</h2>
              <div className="flex items-center justify-center gap-4 mb-4">
                <Icon name="Flame" className="w-12 h-12 text-orange-400 animate-pulse" />
                <span className="text-6xl font-bold font-mono text-orange-400">{socialStreak}</span>
                <span className="text-xl text-gray-300 font-mono">days</span>
              </div>
              <p className="text-gray-400 font-mono">Keep the momentum going!</p>
            </div>
          </section>

          {/* Flex Cards Gallery */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-cyan-400 mb-8">FLEX CARDS</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {flexCards.map(card => (
                <FlexCard key={card.id} card={card} onSelect={handleCardSelect} />
              ))}
            </div>
          </section>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Badge Showcase */}
            <section>
              <h2 className="text-2xl font-bold text-cyan-400 mb-6">BADGES</h2>
              <div className="space-y-4">
                {badges.map(badge => (
                  <BadgeCard key={badge.id} badge={badge} />
                ))}
              </div>
            </section>

            {/* Memory Replay */}
            <section className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-cyan-400 mb-6">MEMORY REPLAY</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {memories.map(memory => (
                  <MemoryCard key={memory.id} memory={memory} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Selected Card Modal */}
      {selectedCard && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center">
          <div className="bg-gray-900 border-2 border-cyan-500 rounded-none p-8 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-cyan-400 font-mono font-bold text-xl">CARD DETAILS</h3>
              <button
                onClick={() => setSelectedCard(null)}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                <Icon name="X" className="w-6 h-6" />
              </button>
            </div>
            
            <div className="text-center mb-6">
              <img
                src={`https://images.unsplash.com/photo-${selectedCard.imageId}?w=200&h=120&fit=crop&auto=format`}
                alt={selectedCard.name}
                className="w-full h-32 object-cover rounded-none mb-4"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/200x120/1a1a2e/eaeaea?text=Card';
                }}
              />
              <h4 className="text-white font-mono font-bold text-lg mb-2">{selectedCard.name}</h4>
              <p className="text-gray-400 font-mono text-sm mb-4">{selectedCard.description}</p>
            </div>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400 font-mono">Rarity:</span>
                <span className="text-white font-mono capitalize">{selectedCard.rarity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 font-mono">Power:</span>
                <span className="text-white font-mono">{selectedCard.power}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 font-mono">Category:</span>
                <span className="text-white font-mono">{selectedCard.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 font-mono">Card #:</span>
                <span className="text-white font-mono">#{selectedCard.number}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}