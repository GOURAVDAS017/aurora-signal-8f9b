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

const CellCard = ({ cell, onEnter, onPreview }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLocked, setIsLocked] = useState(cell.privacy === 'private' && !cell.isMember);

  const glowIntensity = {
    low: 'shadow-blue-500/20',
    medium: 'shadow-purple-500/30',
    high: 'shadow-orange-500/40',
    chaos: 'shadow-red-500/50',
  };

  const borderColor = {
    low: 'border-blue-500/30',
    medium: 'border-purple-500/30',
    high: 'border-orange-500/30',
    chaos: 'border-red-500/30',
  };

  return (
    <div
      className={`relative bg-gray-900/50 backdrop-blur-md border-2 ${borderColor[cell.activity]} rounded-none p-6 hover:scale-105 transition-all duration-300 cursor-pointer group ${
        isHovered ? `shadow-2xl ${glowIntensity[cell.activity]}` : 'shadow-lg'
      } ${isLocked ? 'opacity-60' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => !isLocked && onEnter(cell)}
    >
      {/* Cell Icon */}
      <div className="absolute top-4 right-4">
        {isLocked ? (
          <div className="w-8 h-8 bg-red-500/20 border border-red-500 rounded-full flex items-center justify-center">
            <Icon name="Lock" className="w-4 h-4 text-red-400" />
          </div>
        ) : (
          <div className={`w-8 h-8 rounded-full border-2 ${borderColor[cell.activity]} animate-pulse`} />
        )}
      </div>

      {/* Cell Header */}
      <div className="flex items-center gap-3 mb-4">
        <img
          src={`https://images.unsplash.com/photo-${cell.imageId}?w=64&h=64&fit=crop&auto=format`}
          alt={cell.name}
          className="w-16 h-16 rounded-none object-cover border-2 border-cyan-500/30"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/64x64/1a1a2e/eaeaea?text=C';
          }}
        />
        <div>
          <h3 className="text-white font-mono font-bold text-lg group-hover:text-cyan-400 transition-colors duration-300">
            {cell.name}
          </h3>
          <p className="text-gray-400 font-mono text-sm">{cell.category}</p>
        </div>
      </div>

      {/* Activity Indicator */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 font-mono text-sm">ACTIVITY</span>
          <span className={`font-mono text-xs px-2 py-1 border ${
            cell.activity === 'low' ? 'bg-blue-500/20 text-blue-300 border-blue-500' :
            cell.activity === 'medium' ? 'bg-purple-500/20 text-purple-300 border-purple-500' :
            cell.activity === 'high' ? 'bg-orange-500/20 text-orange-300 border-orange-500' :
            'bg-red-500/20 text-red-300 border-red-500'
          }`}>
            {cell.activity.toUpperCase()}
          </span>
        </div>
        <div className="w-full bg-gray-800 h-2 rounded-none overflow-hidden">
          <div 
            className={`h-full rounded-none animate-pulse ${
              cell.activity === 'low' ? 'bg-blue-500' :
              cell.activity === 'medium' ? 'bg-purple-500' :
              cell.activity === 'high' ? 'bg-orange-500' :
              'bg-red-500'
            }`}
            style={{ width: `${cell.activityLevel}%` }}
          />
        </div>
      </div>

      {/* Member Count */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="Users" className="w-4 h-4 text-gray-400" />
          <span className="text-white font-mono text-sm">{cell.members} members</span>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${cell.isOnline ? 'bg-green-400 animate-pulse' : 'bg-gray-600'}`} />
          <span className="text-gray-400 font-mono text-xs">{cell.isOnline ? 'LIVE' : 'OFFLINE'}</span>
        </div>
      </div>

      {/* Last Activity */}
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Clock" className="w-4 h-4 text-gray-400" />
        <span className="text-gray-400 font-mono text-xs">Last active {cell.lastActive}</span>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        {!isLocked && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPreview(cell);
            }}
            className="flex-1 px-3 py-2 bg-cyan-500/20 border border-cyan-500 text-cyan-300 font-mono text-xs hover:bg-cyan-500/30 transition-all duration-300"
          >
            PREVIEW
          </button>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            // TODO: Handle invite/share
          }}
          className="px-3 py-2 bg-gray-700/50 border border-gray-600 text-gray-300 font-mono text-xs hover:bg-gray-700/70 transition-all duration-300"
        >
          <Icon name="Share2" className="w-4 h-4" />
        </button>
      </div>

      {/* Locked Overlay */}
      {isLocked && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
          <div className="text-center">
            <Icon name="Lock" className="w-12 h-12 text-red-400 mb-2 mx-auto" />
            <p className="text-red-400 font-mono text-xs">INVITATION REQUIRED</p>
          </div>
        </div>
      )}
    </div>
  );
};

const CellActivityCard = ({ activity }) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-4 hover:border-cyan-400/40 transition-all duration-300">
      <div className="flex items-center gap-3 mb-3">
        <img
          src={`https://images.unsplash.com/photo-${activity.user.avatarId}?w=40&h=40&fit=crop&auto=format`}
          alt={activity.user.handle}
          className="w-10 h-10 rounded-none object-cover border border-cyan-500/30"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/40x40/1a1a2e/eaeaea?text=U';
          }}
        />
        <div>
          <p className="text-white font-mono text-sm font-bold">{activity.user.handle}</p>
          <p className="text-gray-400 font-mono text-xs">{activity.time}</p>
        </div>
      </div>
      <p className="text-gray-200 font-mono text-sm mb-3">{activity.content}</p>
      <div className="flex items-center gap-4 text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <Icon name="Zap" className="w-3 h-3" />
          {activity.reactions.pulse}
        </span>
        <span className="flex items-center gap-1">
          <Icon name="Heart" className="w-3 h-3" />
          {activity.reactions.resonate}
        </span>
        <span className="flex items-center gap-1">
          <Icon name="MessageCircle" className="w-3 h-3" />
          {activity.comments}
        </span>
      </div>
    </div>
  );
};

const PrivateEventCard = ({ event }) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-purple-500/30 rounded-none p-4 hover:border-purple-400/40 transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-white font-mono font-bold">{event.title}</h4>
        <span className="px-2 py-1 bg-purple-500/20 border border-purple-500 text-purple-300 font-mono text-xs">
          PRIVATE
        </span>
      </div>
      <p className="text-gray-400 font-mono text-sm mb-3">{event.description}</p>
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <span className="text-gray-400 font-mono flex items-center gap-1">
            <Icon name="Calendar" className="w-4 h-4" />
            {event.date}
          </span>
          <span className="text-gray-400 font-mono flex items-center gap-1">
            <Icon name="Users" className="w-4 h-4" />
            {event.attendees}/{event.maxAttendees}
          </span>
        </div>
        <button className="px-3 py-1 bg-purple-500/20 border border-purple-500 text-purple-300 font-mono text-xs hover:bg-purple-500/30 transition-colors duration-300">
          RSVP
        </button>
      </div>
    </div>
  );
};

const InviteModal = ({ isOpen, onClose }) => {
  const [inviteCode, setInviteCode] = useState('');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleInvite = () => {
    // TODO: Handle invite logic
    console.log('Inviting:', email);
    setEmail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center">
      <div className="bg-gray-900 border border-cyan-500/30 rounded-none p-8 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-cyan-400 font-mono font-bold text-xl">INVITE FRIENDS</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors duration-300"
          >
            <Icon name="X" className="w-6 h-6" />
          </button>
        </div>
        
        <div className="mb-6">
          <label className="block text-gray-400 font-mono text-sm mb-2">INVITATION CODE</label>
          <div className="bg-gray-800 border border-gray-600 rounded-none p-3 font-mono text-cyan-400 text-center">
            {inviteCode || 'GENERATING...'}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-gray-400 font-mono text-sm mb-2">EMAIL ADDRESS</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="friend@example.com"
            className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-none text-white font-mono placeholder-gray-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleInvite}
            className="flex-1 px-4 py-3 bg-cyan-500/20 border border-cyan-500 text-cyan-300 font-mono hover:bg-cyan-500/30 transition-colors duration-300"
          >
            SEND INVITE
          </button>
          <button
            onClick={onClose}
            className="px-4 py-3 bg-gray-700/50 border border-gray-600 text-gray-300 font-mono hover:bg-gray-700/70 transition-colors duration-300"
          >
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Cells() {
  const [myCells, setMyCells] = useState([]);
  const [discoverCells, setDiscoverCells] = useState([]);
  const [cellActivities, setCellActivities] = useState([]);
  const [privateEvents, setPrivateEvents] = useState([]);
  const [selectedCell, setSelectedCell] = useState(null);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: connect API endpoint /api/cells/my-cells
    setTimeout(() => {
      const mockMyCells = [
        {
          id: 1,
          name: 'Code Ninjas',
          category: 'Tech & Dev',
          members: 42,
          activity: 'high',
          activityLevel: 85,
          isOnline: true,
          lastActive: '2m ago',
          privacy: 'private',
          isMember: true,
          imageId: '1461749280684-dccba630e2f6',
        },
        {
          id: 2,
          name: 'Neon Dreams',
          category: 'Art & Design',
          members: 28,
          activity: 'medium',
          activityLevel: 67,
          isOnline: true,
          lastActive: '15m ago',
          privacy: 'public',
          isMember: true,
          imageId: '1513364776144-60967b0f800f',
        },
        {
          id: 3,
          name: 'Void Runners',
          category: 'Gaming',
          members: 156,
          activity: 'chaos',
          activityLevel: 94,
          isOnline: true,
          lastActive: 'now',
          privacy: 'private',
          isMember: true,
          imageId: '1554080353-a576cf803bda',
        },
      ];

      const mockDiscoverCells = [
        {
          id: 4,
          name: 'Quantum Coffee',
          category: 'Lifestyle',
          members: 89,
          activity: 'medium',
          activityLevel: 72,
          isOnline: false,
          lastActive: '1h ago',
          privacy: 'public',
          isMember: false,
          imageId: '1495474472287-4d71bcdd2085',
        },
        {
          id: 5,
          name: 'Synthwave Society',
          category: 'Music',
          members: 234,
          activity: 'high',
          activityLevel: 88,
          isOnline: true,
          lastActive: '5m ago',
          privacy: 'private',
          isMember: false,
          imageId: '1452587925148-ce544e77e70d',
        },
        {
          id: 6,
          name: 'Digital Nomads',
          category: 'Professional',
          members: 67,
          activity: 'low',
          activityLevel: 34,
          isOnline: false,
          lastActive: '3h ago',
          privacy: 'public',
          isMember: false,
          imageId: '1522071820081-009f0129c71c',
        },
      ];

      const mockActivities = [
        {
          id: 1,
          user: { handle: '@void', avatarId: '1497366216548-37526070297c' },
          content: 'Just deployed a new feature to the cell dashboard. Check it out!',
          time: '2m ago',
          reactions: { pulse: 12, resonate: 8 },
          comments: 5,
        },
        {
          id: 2,
          user: { handle: '@neon', avatarId: '1600880292203-757bb62d4baf' },
          content: 'Working on a new digital art piece for the gallery. Almost done!',
          time: '15m ago',
          reactions: { pulse: 8, resonate: 15 },
          comments: 7,
        },
        {
          id: 3,
          user: { handle: '@cipher', avatarId: '1552664730-d307ca884978' },
          content: 'Late night gaming session starting in 30 minutes. Who\'s in?',
          time: '30m ago',
          reactions: { pulse: 20, resonate: 12 },
          comments: 23,
        },
      ];

      const mockEvents = [
        {
          id: 1,
          title: 'Code Review Session',
          description: 'Weekly code review and knowledge sharing',
          date: 'Tomorrow 8PM',
          attendees: 12,
          maxAttendees: 20,
        },
        {
          id: 2,
          title: 'Digital Art Showcase',
          description: 'Monthly exhibition of member artwork',
          date: 'Friday 7PM',
          attendees: 28,
          maxAttendees: 50,
        },
      ];

      setMyCells(mockMyCells);
      setDiscoverCells(mockDiscoverCells);
      setCellActivities(mockActivities);
      setPrivateEvents(mockEvents);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleCellEnter = (cell) => {
    setSelectedCell(cell);
    // TODO: Navigate to cell detail view
    console.log('Entering cell:', cell.name);
  };

  const handleCellPreview = (cell) => {
    // TODO: Show cell preview modal
    console.log('Previewing cell:', cell.name);
  };

  const handleJoinCell = (cell) => {
    // TODO: Handle join cell logic
    console.log('Joining cell:', cell.name);
  };

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold text-cyan-400 mb-4">CELLS</h1>
            <p className="text-gray-400 font-mono text-lg mb-8">Secret micro-communities in the digital void</p>
            <button
              onClick={() => setIsInviteModalOpen(true)}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-black font-mono font-bold rounded-none hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
            >
              INVITE FRIENDS
            </button>
          </div>

          {/* My Cells */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-cyan-400">MY CELLS</h2>
              <button className="text-cyan-400 hover:text-white transition-colors duration-300">
                <Icon name="PlusCircle" className="w-6 h-6" />
              </button>
            </div>
            
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-gray-900/30 border border-gray-700 rounded-none p-6 animate-pulse">
                    <div className="h-16 bg-gray-700 mb-4" />
                    <div className="h-4 bg-gray-700 mb-2" />
                    <div className="h-4 bg-gray-700 w-2/3" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myCells.map(cell => (
                  <CellCard
                    key={cell.id}
                    cell={cell}
                    onEnter={handleCellEnter}
                    onPreview={handleCellPreview}
                  />
                ))}
              </div>
            )}
          </section>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Discover Cells */}
            <section className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-cyan-400 mb-6">DISCOVER CELLS</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {discoverCells.map(cell => (
                  <div key={cell.id} className="relative">
                    <CellCard
                      cell={cell}
                      onEnter={handleJoinCell}
                      onPreview={handleCellPreview}
                    />
                    {!cell.isMember && (
                      <button
                        onClick={() => handleJoinCell(cell)}
                        className="absolute bottom-4 right-4 px-3 py-1 bg-green-500/20 border border-green-500 text-green-300 font-mono text-xs hover:bg-green-500/30 transition-colors duration-300"
                      >
                        JOIN
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Sidebar */}
            <section className="space-y-8">
              {/* Cell Activity Feed */}
              <div>
                <h2 className="text-xl font-bold text-cyan-400 mb-4">CELL ACTIVITY</h2>
                <div className="space-y-3">
                  {cellActivities.map(activity => (
                    <CellActivityCard key={activity.id} activity={activity} />
                  ))}
                </div>
              </div>

              {/* Private Events */}
              <div>
                <h2 className="text-xl font-bold text-cyan-400 mb-4">PRIVATE EVENTS</h2>
                <div className="space-y-3">
                  {privateEvents.map(event => (
                    <PrivateEventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-4">
                <h3 className="text-cyan-400 font-mono font-bold mb-4">YOUR STATS</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-mono">Active Cells</span>
                    <span className="text-white font-mono">{myCells.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-mono">Total Members</span>
                    <span className="text-white font-mono">
                      {myCells.reduce((sum, cell) => sum + cell.members, 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-mono">Private Cells</span>
                    <span className="text-white font-mono">
                      {myCells.filter(cell => cell.privacy === 'private').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-mono">Events This Week</span>
                    <span className="text-white font-mono">{privateEvents.length}</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <InviteModal 
        isOpen={isInviteModalOpen} 
        onClose={() => setIsInviteModalOpen(false)} 
      />

      <Footer />
    </div>
  );
}