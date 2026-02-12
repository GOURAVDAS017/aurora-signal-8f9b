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

const AnimatedNEXLogo = () => {
  return (
    <div className="relative w-32 h-32 mx-auto mb-8">
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border-4 border-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
      
      {/* Middle ring */}
      <div className="absolute inset-4 rounded-full border-2 border-purple-500 animate-ping" />
      
      {/* Inner hexagon */}
      <div className="absolute inset-8 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-none" 
           style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
        <div className="absolute inset-2 bg-black rounded-none flex items-center justify-center"
             style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
          <span className="text-cyan-400 font-mono font-bold text-xl">NEX</span>
        </div>
      </div>
      
      {/* Orbiting particles */}
      <div className="absolute inset-0">
        {[0, 1, 2, 3, 4, 5].map(i => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full"
            style={{
              top: '50%',
              left: '50%',
              transform: `rotate(${i * 60}deg) translateX(60px) translateY(-50%)`,
              animation: `pulse 2s infinite ${i * 0.2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};

const NeonInput = ({ icon, type = 'text', placeholder, value, onChange, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative mb-6">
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

const SocialLoginButton = ({ provider, icon, onClick }) => {
  const providerColors = {
    google: 'bg-red-500/20 border-red-500 text-red-300 hover:bg-red-500/30 hover:shadow-red-500/20',
    github: 'bg-gray-500/20 border-gray-500 text-gray-300 hover:bg-gray-500/30 hover:shadow-gray-500/20',
    twitter: 'bg-blue-500/20 border-blue-500 text-blue-300 hover:bg-blue-500/30 hover:shadow-blue-500/20',
  };

  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-3 w-full py-3 border-2 rounded-none font-mono transition-all duration-300 ${providerColors[provider]}`}
    >
      <Icon name={icon} className="w-5 h-5" />
      <span>Continue with {provider.charAt(0).toUpperCase() + provider.slice(1)}</span>
    </button>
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

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // TODO: connect API endpoint /api/auth/login
    console.log('Login attempt:', { email, password });

    setTimeout(() => {
      setIsLoading(false);
      // Simulate successful login
      window.location.href = '/';
    }, 2000);
  };

  const handleSocialLogin = (provider) => {
    console.log(`Social login with ${provider}`);
    // TODO: Implement social login
  };

  const handleForgotPassword = () => {
    console.log('Forgot password clicked');
    // TODO: Implement forgot password
  };

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      {/* Animated background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20 animate-gradient-xy" />
      
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        <div className="max-w-md mx-auto">
          {/* NEX Logo */}
          <div className="text-center mb-12">
            <AnimatedNEXLogo />
            <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">NEX</h1>
            <p className="text-gray-400 font-mono">Enter the digital void</p>
          </div>

          {/* Login Form */}
          <div className="bg-gray-900/50 backdrop-blur-md border border-cyan-500/20 rounded-none p-8 shadow-2xl shadow-cyan-500/10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <NeonInput
                icon="Mail"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              
              <div className="relative">
                <NeonInput
                  icon="Lock"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                >
                  <Icon name={showPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center justify-between mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 bg-gray-800 border border-gray-600 rounded text-cyan-400 focus:ring-0" />
                  <span className="text-gray-400 font-mono text-sm">Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-cyan-400 hover:text-cyan-300 font-mono text-sm transition-colors duration-300"
                >
                  Forgot password?
                </button>
              </div>

              <RippleButton
                onClick={handleSubmit}
                disabled={isLoading || !email || !password}
                className={`w-full py-4 font-mono font-bold text-lg rounded-none transition-all duration-300 ${
                  isLoading || !email || !password
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-500 to-purple-500 text-black hover:shadow-lg hover:shadow-cyan-500/50 active:scale-95'
                }`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-3">
                    <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                    ENTERING VOID...
                  </span>
                ) : (
                  'LOGIN TO NEX'
                )}
              </RippleButton>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-gray-900 text-gray-400 font-mono">OR CONTINUE WITH</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="space-y-3 mb-6">
              <SocialLoginButton
                provider="google"
                icon="Chrome"
                onClick={() => handleSocialLogin('google')}
              />
              <SocialLoginButton
                provider="github"
                icon="Github"
                onClick={() => handleSocialLogin('github')}
              />
              <SocialLoginButton
                provider="twitter"
                icon="Twitter"
                onClick={() => handleSocialLogin('twitter')}
              />
            </div>

            {/* Sign up link */}
            <p className="text-center text-gray-400 font-mono text-sm">
              Don't have an account?{' '}
              <a href="/signup" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
                Join the network
              </a>
            </p>
          </div>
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