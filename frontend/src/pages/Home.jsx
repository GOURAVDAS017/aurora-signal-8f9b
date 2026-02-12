import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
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
          <Link to="/" className="text-white hover:text-cyan-400 transition-colors duration-300">Home</Link>
          <Link to="/notifications" className="text-white hover:text-cyan-400 transition-colors duration-300">
            <Icon name="Bell" className="w-5 h-5" />
          </Link>
          <Link to="/settings" className="text-white hover:text-cyan-400 transition-colors duration-300">
            <Icon name="Settings" className="w-5 h-5" />
          </Link>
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

const StatusRing = ({ user, isOnline }) => {
  return (
    <div className="flex flex-col items-center gap-2 min-w-[72px]">
      <div className="relative w-16 h-16">
        <img
          src={`https://images.unsplash.com/photo-${user.avatarId}?w=64&h=64&fit=crop&auto=format`}
          alt={user.name}
          className="w-full h-full rounded-full object-cover border-2 border-cyan-400"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/64x64/1a1a2e/eaeaea?text=U';
          }}
        />
        {isOnline && (
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-cyan-400 rounded-full animate-pulse" />
        )}
      </div>
      <span className="text-xs text-white font-mono truncate w-full text-center">{user.handle}</span>
    </div>
  );
};

const PingCard = ({ ping, onReact }) => {
  const vibeColors = {
    chill: 'bg-blue-500/20 text-blue-300 border-blue-500',
    hype: 'bg-pink-500/20 text-pink-300 border-pink-500',
    deep: 'bg-purple-500/20 text-purple-300 border-purple-500',
    fire: 'bg-orange-500/20 text-orange-300 border-orange-500',
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-6 hover:border-cyan-400/40 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <img
            src={`https://images.unsplash.com/photo-${ping.user.avatarId}?w=48&h=48&fit=crop&auto=format`}
            alt={ping.user.name}
            className="w-12 h-12 rounded-full object-cover border border-cyan-500/30"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/48x48/1a1a2e/eaeaea?text=U';
            }}
          />
          <div>
            <h3 className="text-white font-mono font-bold">{ping.user.handle}</h3>
            <p className="text-gray-400 text-sm font-mono">{ping.time}</p>
          </div>
        </div>
        <span className={`px-3 py-1 text-xs font-mono border ${vibeColors[ping.vibe]}`}>
          {ping.vibe}
        </span>
      </div>
      
      <p className="text-gray-200 font-mono mb-4 leading-relaxed">{ping.content}</p>
      
      {ping.image && (
        <img
          src={`https://images.unsplash.com/photo-${ping.image}?w=600&h=400&fit=crop&auto=format`}
          alt="Ping content"
          className="w-full h-48 object-cover mb-4 border border-cyan-500/20"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Image';
          }}
        />
      )}
      
      <div className="flex items-center gap-4">
        <button
          onClick={() => onReact(ping.id, 'pulse')}
          className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors duration-300"
        >
          <Icon name="Zap" className="w-4 h-4" />
          <span className="font-mono text-sm">{ping.reactions.pulse}</span>
        </button>
        <button
          onClick={() => onReact(ping.id, 'resonate')}
          className="flex items-center gap-2 text-gray-400 hover:text-pink-400 transition-colors duration-300"
        >
          <Icon name="Heart" className="w-4 h-4" />
          <span className="font-mono text-sm">{ping.reactions.resonate}</span>
        </button>
        <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300">
          <Icon name="MessageCircle" className="w-4 h-4" />
          <span className="font-mono text-sm">{ping.comments}</span>
        </button>
      </div>
    </div>
  );
};

const SocialHeatmap = () => {
  const heatmapData = Array.from({ length: 7 }, () => Array.from({ length: 24 }, () => Math.floor(Math.random() * 5)));
  
  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-6">
      <h3 className="text-white font-mono font-bold mb-4">NETWORK ACTIVITY</h3>
      <div className="grid grid-cols-24 gap-1">
        {heatmapData.map((day, dayIdx) => (
          day.map((hour, hourIdx) => {
            const intensity = ['bg-gray-800', 'bg-cyan-900', 'bg-cyan-700', 'bg-cyan-500', 'bg-cyan-300'][hour];
            return (
              <div
                key={`${dayIdx}-${hourIdx}`}
                className={`w-3 h-3 ${intensity} hover:scale-125 transition-transform duration-200`}
                title={`${dayIdx}d ${hourIdx}h: ${hour * 20}% activity`}
              />
            );
          })
        ))}
      </div>
    </div>
  );
};

const ChallengeCard = ({ challenge }) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-4 hover:border-cyan-400/40 transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-white font-mono font-bold">{challenge.title}</h4>
        <span className="text-cyan-400 font-mono text-sm">{challenge.reward}</span>
      </div>
      <p className="text-gray-400 font-mono text-sm mb-3">{challenge.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-gray-500 font-mono text-xs">{challenge.participants} participants</span>
        <button className="px-3 py-1 bg-cyan-500/20 border border-cyan-500 text-cyan-300 font-mono text-xs hover:bg-cyan-500/30 transition-colors duration-300">
          JOIN
        </button>
      </div>
    </div>
  );
};

const QuickAction = ({ icon, label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 p-4 bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none hover:border-cyan-400/40 hover:bg-gray-900/70 transition-all duration-300 group"
    >
      <Icon name={icon} className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
      <span className="text-white font-mono text-xs">{label}</span>
    </button>
  );
};

export default function Home() {
  const [pings, setPings] = useState([]);
  const [statusUsers] = useState([
    { id: 1, name: 'Alex', handle: '@void', avatarId: '1497366216548-37526070297c', isOnline: true },
    { id: 2, name: 'Sam', handle: '@glitch', avatarId: '1522071820081-009f0129c71c', isOnline: true },
    { id: 3, name: 'Rae', handle: '@neon', avatarId: '1600880292203-757bb62b4baf', isOnline: false },
    { id: 4, name: 'Max', handle: '@cipher', avatarId: '1552664730-d307ca884978', isOnline: true },
    { id: 5, name: 'Zoe', handle: '@pixel', avatarId: '1542744173-8e7e53415bb0', isOnline: true },
  ]);
  
  const [challenges] = useState([
    { id: 1, title: 'MIDNIGHT HACK', description: 'Code from 12-6 AM', reward: '500 XP', participants: 234 },
    { id: 2, title: 'BUG BOUNTY', description: 'Find 10 glitches', reward: '1000 XP', participants: 567 },
    { id: 3, title: 'PULSE WAVE', description: 'Post every hour', reward: '750 XP', participants: 189 },
  ]);

  useEffect(() => {
    // TODO: connect API endpoint /api/pings/active
    const mockPings = [
      {
        id: 1,
        user: { name: 'Alex Chen', handle: '@void', avatarId: '1497366216548-37526070297c' },
        content: 'Just deployed a neural network that predicts social trends. The future is now.',
        time: '2m ago',
        vibe: 'hype',
        reactions: { pulse: 42, resonate: 18 },
        comments: 7,
        image: '1551288049-bebda4e38f71',
      },
      {
        id: 2,
        user: { name: 'Sam Rivera', handle: '@glitch', avatarId: '1522071820081-009f0129c71c' },
        content: 'Late night coding session. Coffee + code = pure bliss. Who else is grinding?',
        time: '15m ago',
        vibe: 'chill',
        reactions: { pulse: 28, resonate: 34 },
        comments: 12,
        image: null,
      },
      {
        id: 3,
        user: { name: 'Rae Kim', handle: '@neon', avatarId: '1600880292203-757bb62d4baf' },
        content: 'The matrix is breaking. Reality is just another layer of abstraction.',
        time: '1h ago',
        vibe: 'deep',
        reactions: { pulse: 67, resonate: 45 },
        comments: 23,
        image: '1460925895917-afdab827c52f',
      },
    ];
    setPings(mockPings);
  }, []);

  const handleReaction = (pingId, type) => {
    setPings(prev => prev.map(ping => 
      ping.id === pingId 
        ? { ...ping, reactions: { ...ping.reactions, [type]: ping.reactions[type] + 1 } }
        : ping
    ));
  };

  const scrollRef = useRef(null);

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Live Status Stories */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-cyan-400">LIVE STATUS</h2>
            <button className="text-cyan-400 hover:text-white transition-colors duration-300">
              <Icon name="ChevronRight" className="w-6 h-6" />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide" ref={scrollRef}>
            {statusUsers.map(user => (
              <StatusRing key={user.id} user={user} isOnline={user.isOnline} />
            ))}
          </div>
        </section>

        {/* Active Pings Feed */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-cyan-400 mb-8">ACTIVE PINGS</h2>
          <div className="grid gap-6">
            {pings.map(ping => (
              <PingCard key={ping.id} ping={ping} onReact={handleReaction} />
            ))}
          </div>
        </section>

        {/* Social Heatmap Preview */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-cyan-400 mb-6">NETWORK HEATMAP</h2>
          <SocialHeatmap />
        </section>

        {/* NEX Challenges */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-cyan-400 mb-6">NEX CHALLENGES</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {challenges.map(challenge => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-cyan-400 mb-6">QUICK ACTIONS</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <QuickAction icon="PlusCircle" label="CREATE PING" onClick={() => console.log('Create ping')} />
            <QuickAction icon="Users" label="FIND TRIBE" onClick={() => console.log('Find tribe')} />
            <QuickAction icon="Zap" label="PULSE WAVE" onClick={() => console.log('Pulse wave')} />
            <QuickAction icon="MapPin" label="CHECK IN" onClick={() => console.log('Check in')} />
          </div>
        </section>
      </main>

      {/* Floating Create Ping Button */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-cyan-500 border-2 border-cyan-300 rounded-none flex items-center justify-center hover:bg-cyan-400 hover:scale-110 transition-all duration-300 shadow-lg shadow-cyan-500/50">
        <Icon name="Plus" className="w-8 h-8 text-black" />
      </button>

      <Footer />
    </div>
  );
}