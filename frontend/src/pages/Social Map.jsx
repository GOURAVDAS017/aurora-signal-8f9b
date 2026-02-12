import React, { useState, useEffect, useRef } from 'react';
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

const ActivityZone = ({ zone, onHover }) => {
  const zoneColors = {
    calm: 'bg-blue-500/20 border-blue-500 shadow-blue-500/30',
    social: 'bg-purple-500/20 border-purple-500 shadow-purple-500/30',
    active: 'bg-orange-500/20 border-orange-500 shadow-orange-500/30',
    chaos: 'bg-red-500/20 border-red-500 shadow-red-500/30',
  };

  const pulseIntensity = {
    calm: 'animate-pulse',
    social: 'animate-ping',
    active: 'animate-bounce',
    chaos: 'animate-pulse',
  };

  return (
    <div
      className={`absolute rounded-none border-2 ${zoneColors[zone.type]} ${pulseIntensity[zone.type]} cursor-pointer hover:scale-110 transition-all duration-300`}
      style={{
        left: `${zone.x}%`,
        top: `${zone.y}%`,
        width: `${zone.size}%`,
        height: `${zone.size}%`,
        transform: 'translate(-50%, -50%)',
      }}
      onMouseEnter={() => onHover(zone)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
    </div>
  );
};

const PingMarker = ({ ping, onClick }) => {
  return (
    <div
      className="absolute w-4 h-4 bg-cyan-400 rounded-full animate-pulse cursor-pointer hover:scale-150 transition-all duration-300 shadow-lg shadow-cyan-400/50"
      style={{
        left: `${ping.x}%`,
        top: `${ping.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
      onClick={() => onClick(ping)}
    >
      <div className="absolute inset-0 bg-cyan-400 rounded-full animate-ping" />
    </div>
  );
};

const FloatingPingCard = ({ ping, position, onClose }) => {
  if (!ping) return null;

  return (
    <div
      className="absolute bg-gray-900/90 backdrop-blur-md border border-cyan-500/30 rounded-none p-4 w-64 z-20 shadow-xl shadow-cyan-500/20"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, -100%)',
      }}
    >
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-400 hover:text-white transition-colors duration-300"
      >
        <Icon name="X" className="w-4 h-4" />
      </button>
      <div className="flex items-center gap-3 mb-3">
        <img
          src={`https://images.unsplash.com/photo-${ping.user.avatarId}?w=32&h=32&fit=crop&auto=format`}
          alt={ping.user.name}
          className="w-8 h-8 rounded-full object-cover border border-cyan-500/30"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/32x32/1a1a2e/eaeaea?text=U';
          }}
        />
        <div>
          <p className="text-white font-mono text-sm font-bold">{ping.user.handle}</p>
          <p className="text-gray-400 font-mono text-xs">{ping.time}</p>
        </div>
      </div>
      <p className="text-gray-200 font-mono text-sm mb-2">{ping.content}</p>
      <div className="flex items-center gap-3 text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <Icon name="Zap" className="w-3 h-3" />
          {ping.reactions.pulse}
        </span>
        <span className="flex items-center gap-1">
          <Icon name="Heart" className="w-3 h-3" />
          {ping.reactions.resonate}
        </span>
      </div>
    </div>
  );
};

const HotspotIndicator = ({ hotspot }) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-white font-mono font-bold">{hotspot.name}</h3>
        <span className={`px-2 py-1 text-xs font-mono border ${
          hotspot.level === 'low' ? 'bg-blue-500/20 text-blue-300 border-blue-500' :
          hotspot.level === 'medium' ? 'bg-purple-500/20 text-purple-300 border-purple-500' :
          hotspot.level === 'high' ? 'bg-orange-500/20 text-orange-300 border-orange-500' :
          'bg-red-500/20 text-red-300 border-red-500'
        }`}>
          {hotspot.level.toUpperCase()}
        </span>
      </div>
      <p className="text-gray-400 font-mono text-sm mb-2">{hotspot.description}</p>
      <div className="flex items-center gap-4 text-sm">
        <span className="text-cyan-400 font-mono">{hotspot.activePings} PINGS</span>
        <span className="text-gray-500 font-mono">{hotspot.users} USERS</span>
      </div>
    </div>
  );
};

const LocationFilter = ({ filters, onFilterChange }) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-4">
      <h3 className="text-white font-mono font-bold mb-4">FILTER ZONES</h3>
      <div className="space-y-3">
        {Object.entries(filters).map(([key, value]) => (
          <label key={key} className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={value}
              onChange={(e) => onFilterChange(key, e.target.checked)}
              className="w-4 h-4 bg-black border-2 border-cyan-500 rounded-none text-cyan-400 focus:ring-0 focus:ring-offset-0"
            />
            <span className={`font-mono text-sm capitalize transition-colors duration-300 ${
              value ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'
            }`}>
              {key}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default function SocialMap() {
  const [selectedPing, setSelectedPing] = useState(null);
  const [hoveredZone, setHoveredZone] = useState(null);
  const [mapZoom, setMapZoom] = useState(1);
  const [mapPosition, setMapPosition] = useState({ x: 0, y: 0 });
  const [filters, setFilters] = useState({
    calm: true,
    social: true,
    active: true,
    chaos: true,
  });

  const [activityZones] = useState([
    { id: 1, name: 'Tech District', type: 'active', x: 25, y: 30, size: 15, intensity: 85 },
    { id: 2, name: 'University Hub', type: 'social', x: 60, y: 45, size: 20, intensity: 72 },
    { id: 3, name: 'Downtown Core', type: 'chaos', x: 45, y: 70, size: 25, intensity: 94 },
    { id: 4, name: 'Park Area', type: 'calm', x: 80, y: 20, size: 12, intensity: 34 },
    { id: 5, name: 'Night Market', type: 'social', x: 30, y: 85, size: 18, intensity: 67 },
  ]);

  const [nearbyPings] = useState([
    { id: 1, user: { handle: '@void', avatarId: '1497366216548-37526070297c' }, content: 'Hackathon starting soon!', time: '5m ago', reactions: { pulse: 12, resonate: 8 }, x: 25, y: 30 },
    { id: 2, user: { handle: '@glitch', avatarId: '1522071820081-009f0129c71c' }, content: 'Coffee shop coding session', time: '12m ago', reactions: { pulse: 8, resonate: 15 }, x: 60, y: 45 },
    { id: 3, user: { handle: '@neon', avatarId: '1600880292203-757bb62d4baf' }, content: 'Street art exhibition vibes', time: '18m ago', reactions: { pulse: 20, resonate: 12 }, x: 45, y: 70 },
    { id: 4, user: { handle: '@cipher', avatarId: '1552664730-d307ca884978' }, content: 'Late night debugging', time: '25m ago', reactions: { pulse: 6, resonate: 4 }, x: 30, y: 85 },
  ]);

  const [hotspots] = useState([
    { id: 1, name: 'Central Plaza', level: 'high', description: 'Maximum social activity zone', activePings: 47, users: 234 },
    { id: 2, name: 'Tech Campus', level: 'medium', description: 'Innovation and collaboration hub', activePings: 23, users: 156 },
    { id: 3, name: 'Rooftop Bar', level: 'chaos', description: 'Peak nightlife energy', activePings: 89, users: 412 },
  ]);

  useEffect(() => {
    // TODO: connect API endpoint /api/heatmap/data
  }, []);

  const handleFilterChange = (filter, value) => {
    setFilters(prev => ({ ...prev, [filter]: value }));
  };

  const handlePingClick = (ping, event) => {
    const rect = event.target.getBoundingClientRect();
    setSelectedPing({
      ping,
      position: { x: rect.left + rect.width / 2, y: rect.top },
    });
  };

  const handleMapWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setMapZoom(prev => Math.max(0.5, Math.min(3, prev * delta)));
  };

  const filteredZones = activityZones.filter(zone => filters[zone.type]);

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12 h-screen">
        {/* Interactive Map */}
        <section className="h-full mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-bold text-cyan-400">SOCIAL MAP</h1>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMapZoom(prev => Math.min(3, prev * 1.2))}
                className="p-2 bg-gray-900/50 border border-cyan-500/30 hover:border-cyan-400/40 transition-colors duration-300"
              >
                <Icon name="ZoomIn" className="w-5 h-5 text-cyan-400" />
              </button>
              <button
                onClick={() => setMapZoom(prev => Math.max(0.5, prev * 0.8))}
                className="p-2 bg-gray-900/50 border border-cyan-500/30 hover:border-cyan-400/40 transition-colors duration-300"
              >
                <Icon name="ZoomOut" className="w-5 h-5 text-cyan-400" />
              </button>
              <button
                onClick={() => { setMapZoom(1); setMapPosition({ x: 0, y: 0 }); }}
                className="p-2 bg-gray-900/50 border border-cyan-500/30 hover:border-cyan-400/40 transition-colors duration-300"
              >
                <Icon name="Maximize" className="w-5 h-5 text-cyan-400" />
              </button>
            </div>
          </div>
          
          <div 
            className="relative w-full h-96 bg-gray-900/30 border border-cyan-500/20 rounded-none overflow-hidden cursor-move"
            onWheel={handleMapWheel}
          >
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-20">
              <div className="w-full h-full" style={{
                backgroundImage: 'linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)',
                backgroundSize: '50px 50px',
              }} />
            </div>
            
            {/* Activity Zones */}
            {filteredZones.map(zone => (
              <ActivityZone key={zone.id} zone={zone} onHover={setHoveredZone} />
            ))}
            
            {/* Ping Markers */}
            {nearbyPings.map(ping => (
              <PingMarker key={ping.id} ping={ping} onClick={(e) => handlePingClick(ping, e)} />
            ))}
            
            {/* Floating Ping Card */}
            <FloatingPingCard
              ping={selectedPing?.ping}
              position={selectedPing?.position}
              onClose={() => setSelectedPing(null)}
            />
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Activity Zones */}
          <section>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">ACTIVITY ZONES</h2>
            <div className="space-y-3">
              {filteredZones.map(zone => (
                <div key={zone.id} className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-4 hover:border-cyan-400/40 transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-mono font-bold">{zone.name}</h3>
                    <span className={`px-2 py-1 text-xs font-mono border ${
                      zone.type === 'calm' ? 'bg-blue-500/20 text-blue-300 border-blue-500' :
                      zone.type === 'social' ? 'bg-purple-500/20 text-purple-300 border-purple-500' :
                      zone.type === 'active' ? 'bg-orange-500/20 text-orange-300 border-orange-500' :
                      'bg-red-500/20 text-red-300 border-red-500'
                    }`}>
                      {zone.type.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400 font-mono">Intensity</span>
                    <span className="text-cyan-400 font-mono">{zone.intensity}%</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Nearby Pings */}
          <section>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">NEARBY PINGS</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {nearbyPings.map(ping => (
                <div key={ping.id} className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-4 hover:border-cyan-400/40 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={`https://images.unsplash.com/photo-${ping.user.avatarId}?w=32&h=32&fit=crop&auto=format`}
                      alt={ping.user.handle}
                      className="w-8 h-8 rounded-full object-cover border border-cyan-500/30"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/32x32/1a1a2e/eaeaea?text=U';
                      }}
                    />
                    <div>
                      <p className="text-white font-mono text-sm font-bold">{ping.user.handle}</p>
                      <p className="text-gray-400 font-mono text-xs">{ping.time}</p>
                    </div>
                  </div>
                  <p className="text-gray-200 font-mono text-sm mb-2">{ping.content}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Icon name="Zap" className="w-3 h-3" />
                      {ping.reactions.pulse}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="Heart" className="w-3 h-3" />
                      {ping.reactions.resonate}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Sidebar */}
          <section className="space-y-6">
            {/* Hotspot Indicators */}
            <div>
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">HOTSPOTS</h2>
              <div className="space-y-3">
                {hotspots.map(hotspot => (
                  <HotspotIndicator key={hotspot.id} hotspot={hotspot} />
                ))}
              </div>
            </div>

            {/* Location Filter */}
            <div>
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">FILTER</h2>
              <LocationFilter filters={filters} onFilterChange={handleFilterChange} />
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}