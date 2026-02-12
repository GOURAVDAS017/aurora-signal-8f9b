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
          <a href="/login" className="text-white hover:text-cyan-400 transition-colors duration-300">Login</a>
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

const WelcomeAnimation = ({ step }) => {
  const animations = [
    { icon: 'UserPlus', title: 'JOIN THE NETWORK', subtitle: 'Create your digital identity' },
    { icon: 'MapPin', title: 'FIND YOUR CAMPUS', subtitle: 'Connect with your community' },
    { icon: 'Heart', title: 'CHOOSE INTERESTS', subtitle: 'Personalize your experience' },
    { icon: 'Camera', title: 'SET UP PROFILE', subtitle: 'Showcase your style' },
  ];

  const current = animations[step] || animations[0];

  return (
    <div className="text-center mb-12">
      <div className="relative w-24 h-24 mx-auto mb-6">
        <div className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-pulse" />
        <div className="absolute inset-2 rounded-full border border-purple-500 animate-ping" />
        <div className="absolute inset-4 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center">
          <Icon name={current.icon} className="w-8 h-8 text-black" />
        </div>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-2">{current.title}</h2>
      <p className="text-gray-400 font-mono">{current.subtitle}</p>
    </div>
  );
};

const ProgressIndicator = ({ currentStep, totalSteps }) => {
  return (
    <div className="flex items-center justify-center mb-8">
      {Array.from({ length: totalSteps }, (_, i) => (
        <div key={i} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm transition-all duration-300 ${
              i <= currentStep
                ? 'bg-cyan-500 text-black border-2 border-cyan-400'
                : 'bg-gray-800 text-gray-500 border-2 border-gray-700'
            }`}
          >
            {i + 1}
          </div>
          {i < totalSteps - 1 && (
            <div
              className={`w-16 h-1 mx-2 rounded-none transition-all duration-300 ${
                i < currentStep ? 'bg-cyan-500' : 'bg-gray-700'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
};

const NeonInput = ({ icon, type = 'text', placeholder, value, onChange, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
        <Icon name={icon} className={`w-5 h-5 transition-colors duration-300 ${
          isFocused ? 'text-cyan-400' : 'text-gray-500'
        }`} />
      </div>
      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        className={`w-full pl-12 pr-4 py-4 bg-gray-900/50 border-2 rounded-none text-white font-mono placeholder-gray-500 focus:outline-none transition-all duration-300 ${
          isFocused 
            ? 'border-cyan-400 shadow-lg shadow-cyan-500/20' 
            : 'border-gray-700 hover:border-gray-600'
        }`}
        {...props}
      />
    </div>
  );
};

const InterestTag = ({ interest, isSelected, onToggle }) => {
  return (
    <button
      onClick={() => onToggle(interest)}
      className={`px-4 py-2 border rounded-none font-mono text-sm transition-all duration-300 transform hover:scale-105 ${
        isSelected 
          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500 shadow-lg shadow-cyan-500/30' 
          : 'bg-gray-900/50 border-gray-600 text-gray-400 hover:border-gray-500 hover:text-gray-300'
      }`}
    >
      {interest}
    </button>
  );
};

const CampusSearch = ({ campuses, onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredCampuses = campuses.filter(campus => 
    campus.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campus.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative">
      <div className="relative">
        <Icon name="Search" className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setTimeout(() => setIsOpen(false), 200)}
          placeholder="Search for your campus..."
          className="w-full pl-12 pr-4 py-4 bg-gray-900/50 border-2 border-gray-700 rounded-none text-white font-mono placeholder-gray-500 focus:border-cyan-400 focus:outline-none"
        />
      </div>
      
      {isOpen && filteredCampuses.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-black border border-cyan-500/30 rounded-none max-h-60 overflow-y-auto z-10">
          {filteredCampuses.map(campus => (
            <button
              key={campus.id}
              onClick={() => {
                onSelect(campus);
                setSearchTerm(campus.name);
                setIsOpen(false);
              }}
              className="w-full text-left px-4 py-3 border-b border-gray-800 hover:bg-gray-900/70 transition-colors duration-300"
            >
              <div className="flex items-center gap-3">
                <img
                  src={`https://images.unsplash.com/photo-${campus.imageId}?w=40&h=40&fit=crop&auto=format`}
                  alt={campus.name}
                  className="w-10 h-10 rounded-none object-cover border border-gray-600"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/40x40/1a1a2e/eaeaea?text=C';
                  }}
                />
                <div>
                  <p className="text-white font-mono text-sm font-bold">{campus.name}</p>
                  <p className="text-gray-400 font-mono text-xs">{campus.location}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ProfilePhotoUpload = ({ onPhotoSelect, preview }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      onPhotoSelect(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      onPhotoSelect(files[0]);
    }
  };

  return (
    <div className="text-center">
      <div
        className={`relative w-32 h-32 mx-auto mb-4 border-2 border-dashed rounded-none flex items-center justify-center cursor-pointer transition-all duration-300 ${
          isDragging ? 'border-cyan-400 bg-cyan-500/10' : 'border-gray-600 hover:border-gray-500'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {preview ? (
          <img
            src={preview}
            alt="Profile preview"
            className="w-full h-full object-cover rounded-none"
          />
        ) : (
          <div className="text-center">
            <Icon name="Camera" className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-400 font-mono text-xs">Drop image here</p>
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </div>
      <p className="text-gray-400 font-mono text-sm">Click or drag to upload profile photo</p>
    </div>
  );
};

export default function SignUp() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    campus: null,
    interests: [],
    bio: '',
    handle: '',
    profilePhoto: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [profilePhotoPreview, setProfilePhotoPreview] = useState(null);

  const steps = [
    'Basic Info',
    'Campus Selection',
    'Interests',
    'Profile Setup',
    'Complete',
  ];

  const interests = [
    'Technology', 'Art', 'Music', 'Gaming', 'Sports', 'Food',
    'Travel', 'Photography', 'Fashion', 'Fitness', 'Reading', 'Coding',
    'Design', 'Movies', 'Science', 'Business', 'Writing', 'Dancing',
  ];

  const campuses = [
    { id: 1, name: 'Tech University', location: 'San Francisco, CA', imageId: '1461749280684-dccba630e2f6' },
    { id: 2, name: 'State College', location: 'Los Angeles, CA', imageId: '1522071820081-009f0129c71c' },
    { id: 3, name: 'City University', location: 'New York, NY', imageId: '1552664730-d307ca884978' },
    { id: 4, name: 'Community College', location: 'Chicago, IL', imageId: '1542744173-8e7e53415bb0' },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handlePhotoSelect = (file) => {
    setFormData(prev => ({ ...prev, profilePhoto: file }));
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfilePhotoPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // TODO: connect API endpoint /api/auth/signup
    console.log('Signup data:', formData);

    setTimeout(() => {
      setIsLoading(false);
      // Simulate successful signup
      window.location.href = '/';
    }, 3000);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <NeonInput
              icon="User"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              required
            />
            <NeonInput
              icon="Mail"
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              required
            />
            <NeonInput
              icon="Lock"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
              required
            />
            <NeonInput
              icon="Lock"
              type="password"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
              required
            />
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <CampusSearch
              campuses={campuses}
              onSelect={(campus) => setFormData(prev => ({ ...prev, campus }))}
            />
            {formData.campus && (
              <div className="bg-gray-900/50 border border-cyan-500/30 rounded-none p-4">
                <p className="text-cyan-400 font-mono font-bold mb-2">Selected Campus:</p>
                <p className="text-white font-mono">{formData.campus.name}</p>
                <p className="text-gray-400 font-mono text-sm">{formData.campus.location}</p>
              </div>
            )}
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <p className="text-gray-400 font-mono text-center mb-4">Select your interests (choose at least 3)</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-64 overflow-y-auto">
              {interests.map(interest => (
                <InterestTag
                  key={interest}
                  interest={interest}
                  isSelected={formData.interests.includes(interest)}
                  onToggle={handleInterestToggle}
                />
              ))}
            </div>
            <p className="text-center text-sm text-gray-500 font-mono">
              {formData.interests.length} selected
            </p>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <ProfilePhotoUpload
              onPhotoSelect={handlePhotoSelect}
              preview={profilePhotoPreview}
            />
            <NeonInput
              icon="AtSign"
              placeholder="Handle (@username)"
              value={formData.handle}
              onChange={(e) => setFormData(prev => ({ ...prev, handle: e.target.value }))}
              required
            />
            <div className="relative">
              <Icon name="FileText" className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Tell us about yourself..."
                rows="4"
                className="w-full pl-12 pr-4 py-4 bg-gray-900/50 border-2 border-gray-700 rounded-none text-white font-mono placeholder-gray-500 focus:border-cyan-400 focus:outline-none resize-none"
              />
              <div className="text-right text-xs text-gray-500 font-mono mt-2">
                {formData.bio.length}/200
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center space-y-6">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-green-400 animate-pulse" />
              <div className="absolute inset-4 bg-green-500 rounded-full flex items-center justify-center">
                <Icon name="Check" className="w-8 h-8 text-black" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-green-400 font-mono">WELCOME TO NEX!</h3>
            <p className="text-gray-300 font-mono">Your account is ready. Let's explore the digital void together.</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      {/* Animated background */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/10 via-black to-cyan-900/10 animate-gradient-xy" />
      
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* Welcome Animation */}
          <WelcomeAnimation step={currentStep} />
          
          {/* Progress Indicator */}
          <ProgressIndicator currentStep={currentStep} totalSteps={steps.length} />
          
          {/* Form Container */}
          <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-8 shadow-2xl shadow-cyan-500/10">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-cyan-400 font-mono mb-2">{steps[currentStep]}</h3>
              <p className="text-gray-400 font-mono text-sm">Step {currentStep + 1} of {steps.length}</p>
            </div>
            
            <form onSubmit={handleSubmit}>
              {renderStep()}
              
              {currentStep < steps.length - 1 && (
                <div className="flex gap-4 mt-8">
                  {currentStep > 0 && (
                    <button
                      type="button"
                      onClick={handlePrevious}
                      className="px-6 py-3 bg-gray-700/50 border border-gray-600 text-gray-300 font-mono rounded-none hover:bg-gray-700/70 transition-all duration-300"
                    >
                      BACK
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={
                      currentStep === 0 && (!formData.name || !formData.email || !formData.password || formData.password !== formData.confirmPassword) ||
                      currentStep === 1 && !formData.campus ||
                      currentStep === 2 && formData.interests.length < 3 ||
                      currentStep === 3 && !formData.handle
                    }
                    className={`flex-1 px-6 py-3 font-mono font-bold rounded-none transition-all duration-300 ${
                      (currentStep === 0 && (!formData.name || !formData.email || !formData.password || formData.password !== formData.confirmPassword)) ||
                      (currentStep === 1 && !formData.campus) ||
                      (currentStep === 2 && formData.interests.length < 3) ||
                      (currentStep === 3 && !formData.handle)
                        ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-black hover:shadow-lg hover:shadow-cyan-500/50 active:scale-95'
                    }`}
                  >
                    {currentStep === steps.length - 2 ? 'COMPLETE' : 'NEXT'}
                  </button>
                </div>
              )}
              
              {currentStep === steps.length - 1 && (
                <button
                  type="button"
                  onClick={() => window.location.href = '/'}
                  className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-black font-mono font-bold rounded-none hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300"
                >
                  ENTER NEX
                </button>
              )}
            </form>
          </div>
          
          {/* Login link */}
          <p className="text-center text-gray-400 font-mono text-sm mt-8">
            Already have an account?{' '}
            <a href="/login" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
              Login here
            </a>
          </p>
        </div>
      </main>

      <Footer />

      <style jsx>{`
        @keyframes gradient-xy {
          0%, 100% {
            transform: translateX(0) translateY(0);
          }
          25% {
            transform: translateX(-5%) translateY(-5%);
          }
          50% {
            transform: translateX(5%) translateY(-10%);
          }
          75% {
            transform: translateX(-10%) translateY(5%);
          }
        }
        .animate-gradient-xy {
          animation: gradient-xy 15s ease infinite;
        }
      `}</style>
    </div>
  );
}