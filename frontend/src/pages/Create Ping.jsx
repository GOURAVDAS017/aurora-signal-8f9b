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

const RippleButton = ({ children, onClick, className = '' }) => {
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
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

const VibeTag = ({ vibe, isSelected, onClick }) => {
  const vibeStyles = {
    chill: 'bg-blue-500/20 border-blue-500 text-blue-300 hover:bg-blue-500/30',
    hype: 'bg-pink-500/20 border-pink-500 text-pink-300 hover:bg-pink-500/30',
    deep: 'bg-purple-500/20 border-purple-500 text-purple-300 hover:bg-purple-500/30',
    fire: 'bg-orange-500/20 border-orange-500 text-orange-300 hover:bg-orange-500/30',
    cosmic: 'bg-cyan-500/20 border-cyan-500 text-cyan-300 hover:bg-cyan-500/30',
    glitch: 'bg-green-500/20 border-green-500 text-green-300 hover:bg-green-500/30',
  };

  return (
    <button
      onClick={() => onClick(vibe)}
      className={`px-4 py-2 border rounded-none font-mono text-sm transition-all duration-300 transform hover:scale-105 ${
        isSelected 
          ? `${vibeStyles[vibe]} shadow-lg shadow-${vibe === 'chill' ? 'blue' : vibe === 'hype' ? 'pink' : vibe === 'deep' ? 'purple' : vibe === 'fire' ? 'orange' : vibe === 'cosmic' ? 'cyan' : 'green'}-500/50` 
          : 'bg-gray-900/50 border-gray-600 text-gray-400 hover:border-gray-500 hover:text-gray-300'
      }`}
    >
      {vibe.toUpperCase()}
    </button>
  );
};

const LocationSuggestion = ({ suggestion, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(suggestion)}
      className="w-full text-left px-4 py-3 bg-gray-900/50 border border-gray-700 hover:border-cyan-500/50 hover:bg-gray-900/70 transition-all duration-300"
    >
      <div className="flex items-center gap-3">
        <Icon name="MapPin" className="w-4 h-4 text-cyan-400" />
        <div>
          <p className="text-white font-mono text-sm font-bold">{suggestion.name}</p>
          <p className="text-gray-400 font-mono text-xs">{suggestion.address}</p>
        </div>
      </div>
    </button>
  );
};

const PreviewCard = ({ formData }) => {
  const vibeColors = {
    chill: 'bg-blue-500/20 text-blue-300 border-blue-500',
    hype: 'bg-pink-500/20 text-pink-300 border-pink-500',
    deep: 'bg-purple-500/20 text-purple-300 border-purple-500',
    fire: 'bg-orange-500/20 text-orange-300 border-orange-500',
    cosmic: 'bg-cyan-500/20 text-cyan-300 border-cyan-500',
    glitch: 'bg-green-500/20 text-green-300 border-green-500',
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-6">
      <h3 className="text-cyan-400 font-mono font-bold mb-4">LIVE PREVIEW</h3>
      
      <div className="bg-black/50 border border-gray-700 rounded-none p-4">
        <div className="flex items-center gap-3 mb-4">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=48&h=48&fit=crop&auto=format"
            alt="User"
            className="w-12 h-12 rounded-full object-cover border border-cyan-500/30"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/48x48/1a1a2e/eaeaea?text=U';
            }}
          />
          <div>
            <p className="text-white font-mono font-bold">@your_handle</p>
            <p className="text-gray-400 font-mono text-sm">Just now</p>
          </div>
        </div>
        
        <h4 className="text-white font-mono text-lg mb-2">{formData.title || 'Your Ping Title'}</h4>
        
        {formData.location && (
          <p className="text-gray-300 font-mono text-sm mb-2 flex items-center gap-2">
            <Icon name="MapPin" className="w-4 h-4 text-cyan-400" />
            {formData.location.name}
          </p>
        )}
        
        {formData.datetime && (
          <p className="text-gray-300 font-mono text-sm mb-2 flex items-center gap-2">
            <Icon name="Clock" className="w-4 h-4 text-cyan-400" />
            {new Date(formData.datetime).toLocaleString()}
          </p>
        )}
        
        {formData.vibe && (
          <span className={`inline-block px-3 py-1 text-xs font-mono border ${vibeColors[formData.vibe]}`}>
            {formData.vibe.toUpperCase()}
          </span>
        )}
        
        {formData.maxPeople > 0 && (
          <p className="text-gray-300 font-mono text-sm mt-3 flex items-center gap-2">
            <Icon name="Users" className="w-4 h-4 text-cyan-400" />
            Max {formData.maxPeople} people
          </p>
        )}
      </div>
    </div>
  );
};

export default function CreatePing() {
  const [formData, setFormData] = useState({
    title: '',
    location: null,
    datetime: '',
    vibe: '',
    maxPeople: 10,
    description: '',
  });

  const [locationSearch, setLocationSearch] = useState('');
  const [locationSuggestions, setLocationSuggestions] = useState([]
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const vibes = ['chill', 'hype', 'deep', 'fire', 'cosmic', 'glitch'];

  const mockLocations = [
    { id: 1, name: 'Tech Hub Downtown', address: '123 Innovation St, Tech District', type: 'venue' },
    { id: 2, name: 'Central Park Plaza', address: '456 Green Ave, City Center', type: 'park' },
    { id: 3, name: 'Rooftop Bar 360', address: '789 Skyline Blvd, Downtown', type: 'bar' },
    { id: 4, name: 'University Library', address: '321 Campus Dr, University District', type: 'library' },
    { id: 5, name: 'Neon Cafe', address: '555 Electric St, Arts Quarter', type: 'cafe' },
  ];

  useEffect(() => {
    if (locationSearch.length > 2) {
      const filtered = mockLocations.filter(loc => 
        loc.name.toLowerCase().includes(locationSearch.toLowerCase()) ||
        loc.address.toLowerCase().includes(locationSearch.toLowerCase())
      );
      setLocationSuggestions(filtered);
    } else {
      setLocationSuggestions([]);
    }
  }, [locationSearch]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLocationSelect = (location) => {
    setFormData(prev => ({ ...prev, location }));
    setLocationSearch(location.name);
    setLocationSuggestions([]);
  };

  const handleVibeSelect = (vibe) => {
    setFormData(prev => ({ ...prev, vibe: prev.vibe === vibe ? '' : vibe }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: connect API endpoint /api/pings/create
    console.log('Creating ping:', formData);

    setTimeout(() => {
      setIsSubmitting(false);
      alert('Ping created successfully!');
      // Reset form
      setFormData({
        title: '',
        location: null,
        datetime: '',
        vibe: '',
        maxPeople: 10,
        description: '',
      });
      setLocationSearch('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold text-cyan-400 mb-4">CREATE PING</h1>
            <p className="text-gray-400 font-mono text-lg">Forge your social event in the digital void</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form Section */}
            <div className="space-y-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Ping Title Input */}
                <div className="relative">
                  <label className="block text-cyan-400 font-mono font-bold mb-3">PING TITLE</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="What's happening?"
                    className="w-full px-4 py-4 bg-gray-900/50 border-2 border-gray-700 rounded-none text-white font-mono placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-0 transition-all duration-300"
                    required
                  />
                  <div className="absolute -bottom-6 right-0 text-xs text-gray-500 font-mono">
                    {formData.title.length}/100
                  </div>
                </div>

                {/* Location Picker */}
                <div className="relative">
                  <label className="block text-cyan-400 font-mono font-bold mb-3">LOCATION</label>
                  <div className="relative">
                    <Icon name="MapPin" className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400" />
                    <input
                      type="text"
                      value={locationSearch}
                      onChange={(e) => setLocationSearch(e.target.value)}
                      placeholder="Search for a location..."
                      className="w-full pl-12 pr-4 py-4 bg-gray-900/50 border-2 border-gray-700 rounded-none text-white font-mono placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-0 transition-all duration-300"
                    />
                  </div>
                  {locationSuggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-black border border-cyan-500/30 rounded-none shadow-xl z-10 overflow-hidden">
                      {locationSuggestions.map(suggestion => (
                        <LocationSuggestion
                          key={suggestion.id}
                          suggestion={suggestion}
                          onSelect={handleLocationSelect}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Time Selector */}
                <div>
                  <label className="block text-cyan-400 font-mono font-bold mb-3">DATE & TIME</label>
                  <div className="relative">
                    <Icon name="Calendar" className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400" />
                    <input
                      type="datetime-local"
                      value={formData.datetime}
                      onChange={(e) => handleInputChange('datetime', e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-900/50 border-2 border-gray-700 rounded-none text-white font-mono focus:border-cyan-400 focus:outline-none focus:ring-0 transition-all duration-300"
                      required
                    />
                  </div>
                </div>

                {/* Vibe Tags */}
                <div>
                  <label className="block text-cyan-400 font-mono font-bold mb-4">SELECT VIBE</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {vibes.map(vibe => (
                      <VibeTag
                        key={vibe}
                        vibe={vibe}
                        isSelected={formData.vibe === vibe}
                        onClick={handleVibeSelect}
                      />
                    ))}
                  </div>
                </div>

                {/* Max People Slider */}
                <div>
                  <label className="block text-cyan-400 font-mono font-bold mb-3">
                    MAX PEOPLE: <span className="text-white">{formData.maxPeople}</span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    value={formData.maxPeople}
                    onChange={(e) => handleInputChange('maxPeople', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-none appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-gray-500 font-mono mt-2">
                    <span>1</span>
                    <span>25</span>
                    <span>50</span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-cyan-400 font-mono font-bold mb-3">DESCRIPTION (OPTIONAL)</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Add more details about your Ping..."
                    rows="4"
                    className="w-full px-4 py-4 bg-gray-900/50 border-2 border-gray-700 rounded-none text-white font-mono placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-0 transition-all duration-300 resize-none"
                  />
                  <div className="text-right text-xs text-gray-500 font-mono mt-2">
                    {formData.description.length}/500
                  </div>
                </div>

                {/* Create Button */}
                <RippleButton
                  onClick={handleSubmit}
                  disabled={isSubmitting || !formData.title || !formData.datetime || !formData.vibe}
                  className={`w-full py-4 font-mono font-bold text-lg rounded-none transition-all duration-300 ${
                    isSubmitting || !formData.title || !formData.datetime || !formData.vibe
                      ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-black hover:shadow-lg hover:shadow-cyan-500/50 active:scale-95'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-3">
                      <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                      CREATING PING...
                    </span>
                  ) : (
                    'LAUNCH PING'
                  )}
                </RippleButton>
              </form>
            </div>

            {/* Preview Section */}
            <div>
              <PreviewCard formData={formData} />
              
              {/* Quick Stats */}
              <div className="mt-6 bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-4">
                <h3 className="text-cyan-400 font-mono font-bold mb-4">PING STATS</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-mono text-sm">Characters</span>
                    <span className="text-white font-mono text-sm">{formData.title.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-mono text-sm">Max Capacity</span>
                    <span className="text-white font-mono text-sm">{formData.maxPeople} people</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-mono text-sm">Vibe Power</span>
                    <span className={`font-mono text-sm ${formData.vibe ? 'text-cyan-400' : 'text-gray-600'}`}>
                      {formData.vibe ? `${formData.vibe.toUpperCase()} LEVEL` : 'NOT SET'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400 font-mono text-sm">Time to Launch</span>
                    <span className="text-white font-mono text-sm">
                      {formData.datetime ? `${Math.max(0, Math.ceil((new Date(formData.datetime) - new Date()) / (1000 * 60 * 60)))}h` : 'TBD'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: linear-gradient(45deg, #00FFFF, #FF00FF);
          cursor: pointer;
          border: none;
          clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
        }
        
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: linear-gradient(45deg, #00FFFF, #FF00FF);
          cursor: pointer;
          border: none;
          clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
        }
      `}</style>
    </div>
  );
}