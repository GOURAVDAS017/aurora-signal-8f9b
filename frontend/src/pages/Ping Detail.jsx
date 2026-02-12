import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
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

const RippleButton = ({ children, onClick, className = '', disabled = false }) => {
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    if (disabled) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple = {
      id: Date.now(),
      x,
      y,
      size,
    };

    setRipples(prev => [...prev, newRipple]);

    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);

    if (onClick) onClick(e);
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full animate-ping"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
    </button>
  );
};

const ParticipantAvatar = ({ participant, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ zIndex: 10 + index }}
    >
      <div className={`relative w-12 h-12 rounded-full border-2 border-cyan-400 transition-all duration-300 ${
        isHovered ? 'scale-110 shadow-lg shadow-cyan-500/50' : ''
      }`}>
        <img
          src={`https://images.unsplash.com/photo-${participant.avatarId}?w=48&h=48&fit=crop&auto=format`}
          alt={participant.name}
          className="w-full h-full rounded-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/48x48/1a1a2e/eaeaea?text=U';
          }}
        />
        {participant.isOnline && (
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-black animate-pulse" />
        )}
      </div>
      
      {isHovered && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-900 border border-cyan-500/30 rounded-none p-2 text-xs font-mono whitespace-nowrap z-20">
          <p className="text-white font-bold">{participant.name}</p>
          <p className="text-gray-400">{participant.handle}</p>
        </div>
      )}
    </div>
  );
};

const VibeMeter = ({ currentVibe, userVibe, onVibeChange }) => {
  const vibeLevels = [
    { level: 1, label: 'Chill', color: 'bg-blue-500', icon: 'Snowflake' },
    { level: 2, label: 'Calm', color: 'bg-green-500', icon: 'Leaf' },
    { level: 3, label: 'Active', color: 'bg-yellow-500', icon: 'Zap' },
    { level: 4, label: 'Hype', color: 'bg-orange-500', icon: 'Fire' },
    { level: 5, label: 'Chaos', color: 'bg-red-500', icon: 'Bomb' },
  ];

  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-6">
      <h3 className="text-cyan-400 font-mono font-bold mb-4">CURRENT VIBE</h3>
      
      <div className="flex items-center justify-between mb-6">
        {vibeLevels.map((vibe, index) => {
          const isActive = currentVibe >= vibe.level;
          const isUserVibe = userVibe === vibe.level;
          
          return (
            <button
              key={vibe.level}
              onClick={() => onVibeChange(vibe.level)}
              className={`relative flex flex-col items-center gap-2 transition-all duration-300 ${
                isActive ? 'scale-110' : 'opacity-50'
              } ${isUserVibe ? 'scale-125' : ''}`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                isActive ? vibe.color : 'bg-gray-700'
              } ${isUserVibe ? 'ring-2 ring-cyan-400 animate-pulse' : ''}`}>
                <Icon name={vibe.icon} className="w-6 h-6 text-black" />
              </div>
              <span className="text-xs font-mono text-white">{vibe.label}</span>
            </button>
          );
        })}
      </div>
      
      <div className="w-full bg-gray-800 h-3 rounded-none overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 via-orange-500 to-red-500 rounded-none transition-all duration-500"
          style={{ width: `${(currentVibe / 5) * 100}%` }}
        />
      </div>
      
      <p className="text-center text-gray-400 font-mono text-sm mt-4">
        {currentVibe === 1 && 'Super chill vibes only'}
        {currentVibe === 2 && 'Relaxed and easygoing'}
        {currentVibe === 3 && 'Active and engaging'}
        {currentVibe === 4 && 'High energy and exciting'}
        {currentVibe === 5 && 'Maximum chaos mode'}
      </p>
    </div>
  );
};

const PulseMeter = ({ currentPulse, onPulseSubmit }) => {
  const [userPulse, setUserPulse] = useState(0);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handlePulseSubmit = () => {
    if (userPulse > 0) {
      onPulseSubmit(userPulse);
      setHasSubmitted(true);
    }
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-purple-500/30 rounded-none p-6">
      <h3 className="text-purple-400 font-mono font-bold mb-4">PULSE METER</h3>
      
      <div className="mb-6">
        <p className="text-white font-mono text-sm mb-3">Rate this Ping's energy (1-10)</p>
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(pulse => (
            <button
              key={pulse}
              onClick={() => !hasSubmitted && setUserPulse(pulse)}
              disabled={hasSubmitted}
              className={`w-8 h-8 rounded-none font-mono text-xs transition-all duration-300 ${
                userPulse >= pulse
                  ? 'bg-purple-500 text-black'
                  : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
              } ${hasSubmitted ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'}`}
            >
              {pulse}
            </button>
          ))}
        </div>
        
        {!hasSubmitted && userPulse > 0 && (
          <button
            onClick={handlePulseSubmit}
            className="w-full px-4 py-2 bg-purple-500/20 border border-purple-500 text-purple-300 font-mono text-sm hover:bg-purple-500/30 transition-colors duration-300"
          >
            SUBMIT PULSE ({userPulse}/10)
          </button>
        )}
        
        {hasSubmitted && (
          <div className="text-center">
            <Icon name="CheckCircle" className="w-6 h-6 text-green-400 mx-auto mb-2" />
            <p className="text-green-400 font-mono text-sm">Pulse submitted!</p>
          </div>
        )}
      </div>
      
      <div className="border-t border-gray-700 pt-4">
        <p className="text-gray-400 font-mono text-xs mb-2">Average Pulse</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-gray-800 h-2 rounded-none overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-none transition-all duration-500"
              style={{ width: `${(currentPulse / 10) * 100}%` }}
            />
          </div>
          <span className="text-purple-400 font-mono text-sm font-bold">{currentPulse.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
};

const InteractiveMap = ({ location, participants }) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-6">
      <h3 className="text-cyan-400 font-mono font-bold mb-4">LOCATION</h3>
      
      <div className="relative h-64 bg-gradient-to-br from-gray-800 to-gray-900 rounded-none overflow-hidden mb-4">
        {/* Map background */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: 'linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }} />
        </div>
        
        {/* Location marker */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center animate-pulse">
              <Icon name="MapPin" className="w-6 h-6 text-black" />
            </div>
            <div className="absolute inset-0 w-12 h-12 bg-cyan-500 rounded-full animate-ping" />
          </div>
        </div>
        
        {/* Participant markers */}
        {participants.slice(0, 5).map((participant, index) => (
          <div
            key={participant.id}
            className="absolute w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center"
            style={{
              top: `${20 + index * 15}%`,
              left: `${30 + index * 10}%`,
            }}
          >
            <img
              src={`https://images.unsplash.com/photo-${participant.avatarId}?w=24&h=24&fit=crop&auto=format`}
              alt={participant.name}
              className="w-full h-full rounded-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/24x24/1a1a2e/eaeaea?text=U';
              }}
            />
          </div>
        ))}
      </div>
      
      <div className="flex items-center gap-3 mb-2">
        <Icon name="MapPin" className="w-5 h-5 text-cyan-400" />
        <span className="text-white font-mono font-bold">{location.name}</span>
      </div>
      <p className="text-gray-400 font-mono text-sm mb-2">{location.address}</p>
      <div className="flex items-center gap-4 text-sm">
        <span className="text-gray-400 font-mono flex items-center gap-1">
          <Icon name="Users" className="w-4 h-4" />
          {participants.length} people nearby
        </span>
        <span className="text-gray-400 font-mono flex items-center gap-1">
          <Icon name="Clock" className="w-4 h-4" />
          {location.distance} away
        </span>
      </div>
    </div>
  );
};

export default function PingDetail() {
  const { id } = useParams();
  const [ping, setPing] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [currentVibe, setCurrentVibe] = useState(3);
  const [userVibe, setUserVibe] = useState(0);
  const [currentPulse, setCurrentPulse] = useState(7.2);
  const [isJoined, setIsJoined] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: connect API endpoints
    // /api/pings/:id
    // /api/pings/:id/join

    setTimeout(() => {
      const mockPing = {
        id: parseInt(id),
        title: 'Midnight Code Session',
        description: 'Late night coding at the tech hub. Bring your laptop and let\'s build something awesome together!',
        vibe: 'hype',
        location: {
          name: 'Tech Hub Downtown',
          address: '123 Innovation Street, Tech District',
          distance: '0.5 miles',
          coordinates: { lat: 37.7749, lng: -122.4194 },
        },
        datetime: '2024-01-15T23:00:00Z',
        maxPeople: 15,
        currentPeople: 8,
        creator: {
          name: 'Alex Chen',
          handle: '@voidrunner',
          avatarId: '1497366216548-37526070297c',
        },
      };

      const mockParticipants = [
        { id: 1, name: 'Alex Chen', handle: '@voidrunner', avatarId: '1497366216548-37526070297c', isOnline: true },
        { id: 2, name: 'Sam Rivera', handle: '@glitch', avatarId: '1522071820081-009f0129c71c', isOnline: true },
        { id: 3, name: 'Rae Kim', handle: '@neon', avatarId: '1600880292203-757bb62d4baf', isOnline: false },
        { id: 4, name: 'Max Johnson', handle: '@cipher', avatarId: '1552664730-d307ca884978', isOnline: true },
        { id: 5, name: 'Zoe Davis', handle: '@pixel', avatarId: '1542744173-8e7e53415bb0', isOnline: true },
        { id: 6, name: 'Jordan Lee', handle: '@quantum', avatarId: '1554080353-a576cf803bda', isOnline: false },
        { id: 7, name: 'Casey Wong', handle: '@synth', avatarId: '1452587925148-ce544e77e70d', isOnline: true },
        { id: 8, name: 'Morgan Smith', handle: '@vortex', avatarId: '1513364776144-60967b0f800f', isOnline: true },
      ];

      setPing(mockPing);
      setParticipants(mockParticipants);
      setIsLoading(false);
    }, 1500);
  }, [id]);

  const handleJoinPing = async () => {
    // TODO: connect API endpoint /api/pings/:id/join
    setIsJoined(true);
    // Update participant count
    setPing(prev => ({ ...prev, currentPeople: prev.currentPeople + 1 }));
  };

  const handleVibeChange = (vibe) => {
    setUserVibe(vibe);
    // Update current vibe with some calculation
    setCurrentVibe(prev => Math.min(5, Math.max(1, (prev + vibe) / 2)));
  };

  const handlePulseSubmit = (pulse) => {
    // Update average pulse
    setCurrentPulse(prev => ((prev * 10) + pulse) / 11);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white font-mono">
        <Header />
        <main className="container mx-auto px-4 pt-24 pb-12">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-cyan-400 font-mono">Loading Ping details...</p>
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
        <div className="max-w-6xl mx-auto">
          {/* Ping Header */}
          <section className="mb-8">
            <div className="bg-gray-900/50 backdrop-blur-md border-2 border-pink-500/30 rounded-none p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold text-pink-400 mb-4">{ping.title}</h1>
                  <p className="text-gray-300 font-mono text-lg leading-relaxed">{ping.description}</p>
                </div>
                <span className={`px-4 py-2 border font-mono text-sm ${
                  ping.vibe === 'chill' ? 'bg-blue-500/20 text-blue-300 border-blue-500' :
                  ping.vibe === 'hype' ? 'bg-pink-500/20 text-pink-300 border-pink-500' :
                  ping.vibe === 'deep' ? 'bg-purple-500/20 text-purple-300 border-purple-500' :
                  'bg-orange-500/20 text-orange-300 border-orange-500'
                }`}>
                  {ping.vibe.toUpperCase()}
                </span>
              </div>
              
              <div className="flex items-center gap-6 text-sm text-gray-400 font-mono">
                <span className="flex items-center gap-2">
                  <Icon name="Calendar" className="w-4 h-4" />
                  {new Date(ping.datetime).toLocaleString()}
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="Users" className="w-4 h-4" />
                  {ping.currentPeople}/{ping.maxPeople} people
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="MapPin" className="w-4 h-4" />
                  {ping.location.distance}
                </span>
              </div>
            </div>
          </section>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Location Map */}
              <section>
                <InteractiveMap location={ping.location} participants={participants} />
              </section>

              {/* Participant List */}
              <section>
                <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-6">
                  <h3 className="text-cyan-400 font-mono font-bold mb-6">PARTICIPANTS ({participants.length})</h3>
                  <div className="flex flex-wrap gap-4">
                    {participants.map((participant, index) => (
                      <ParticipantAvatar key={participant.id} participant={participant} index={index} />
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Vibe Meter */}
              <section>
                <VibeMeter 
                  currentVibe={currentVibe} 
                  userVibe={userVibe} 
                  onVibeChange={handleVibeChange} 
                />
              </section>

              {/* Pulse Meter */}
              <section>
                <PulseMeter 
                  currentPulse={currentPulse} 
                  onPulseSubmit={handlePulseSubmit} 
                />
              </section>

              {/* Join Button */}
              <section>
                <RippleButton
                  onClick={handleJoinPing}
                  disabled={isJoined}
                  className={`w-full py-4 font-mono font-bold text-lg rounded-none transition-all duration-300 ${
                    isJoined
                      ? 'bg-green-500/20 border border-green-500 text-green-300'
                      : 'bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-black hover:shadow-lg hover:shadow-pink-500/50 active:scale-95'
                  }`}
                >
                  {isJoined ? (
                    <span className="flex items-center justify-center gap-3">
                      <Icon name="CheckCircle" className="w-5 h-5" />
                      JOINED PING
                    </span>
                  ) : (
                    'JOIN PING'
                  )}
                </RippleButton>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}