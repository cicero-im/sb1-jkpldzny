import React, { useState, useEffect } from 'react';

const CrosshairFrameNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [pulse, setPulse] = useState(0);
  
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setPulse(prev => (prev + 1) % 100);
    }, 50);
    
    return () => clearInterval(pulseInterval);
  }, []);
  
  const pulseFactor = Math.sin(pulse / 18) * 0.06 + 1;
  const lineLength = 6 + Math.sin(pulse / 15) * 1;
  
  return (
    <div className="fixed top-8 right-8 z-50">
      <div 
        className={`relative cursor-pointer transition-all duration-500 ease-in-out ${isOpen ? 'opacity-0' : 'opacity-100'}`}
        onClick={() => setIsOpen(true)}
        style={{ 
          transform: `scale(${pulseFactor})`,
        }}
      >
        <div className="w-8 h-8 flex items-center justify-center">
          <div className="relative w-6 h-6">
            {/* Horizontal Lines */}
            <div className="absolute top-3 left-0 h-px bg-red-800 transition-all duration-300"
                 style={{ 
                   width: `${lineLength}px`, 
                   opacity: 0.8,
                   transform: `translateX(${Math.sin(pulse / 18) * 0.5}px)`
                 }}></div>
            <div className="absolute top-3 right-0 h-px bg-red-800 transition-all duration-300"
                 style={{ 
                   width: `${lineLength}px`, 
                   opacity: 0.8,
                   transform: `translateX(${-Math.sin(pulse / 18) * 0.5}px)`
                 }}></div>
                 
            {/* Vertical Lines */}
            <div className="absolute top-0 left-3 w-px bg-red-800 transition-all duration-300"
                 style={{ 
                   height: `${lineLength}px`, 
                   opacity: 0.8,
                   transform: `translateY(${Math.sin(pulse / 18) * 0.5}px)`
                 }}></div>
            <div className="absolute bottom-0 left-3 w-px bg-red-800 transition-all duration-300"
                 style={{ 
                   height: `${lineLength}px`, 
                   opacity: 0.8,
                   transform: `translateY(${-Math.sin(pulse / 18) * 0.5}px)`
                 }}></div>
                 
            {/* Center Dot */}
            <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-red-800 rounded-full transform -translate-x-1/2 -translate-y-1/2"
                 style={{ 
                   opacity: 0.7 + Math.sin(pulse / 10) * 0.3
                 }}></div>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-5 backdrop-blur-sm z-40" onClick={() => setIsOpen(false)}>
          <div 
            className="absolute top-8 right-8 bg-cream bg-opacity-98 shadow-lg p-7 pt-8 w-52"
            onClick={e => e.stopPropagation()}
            style={{ 
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.03)",
              borderLeft: "1px solid rgba(157, 2, 8, 0.1)",
              borderBottom: "1px solid rgba(157, 2, 8, 0.1)"
            }}
          >
            <div className="flex flex-col space-y-5">
              <button style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: "16px",
                color: "#9D0208",
                letterSpacing: "0.02em",
                fontWeight: 400
              }} className="text-left hover:opacity-80 transition-opacity">Sign In</button>
              
              <button style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: "16px",
                color: "#1A1A1A",
                letterSpacing: "0.02em",
                fontWeight: 400
              }} className="text-left hover:text-red-800 transition-colors">About Us</button>
              
              <button style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: "16px",
                color: "#1A1A1A",
                letterSpacing: "0.02em",
                fontWeight: 400
              }} className="text-left hover:text-red-800 transition-colors">Blog</button>
              
              <button style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: "16px",
                color: "#1A1A1A",
                letterSpacing: "0.02em",
                fontWeight: 400
              }} className="text-left hover:text-red-800 transition-colors">Help</button>
              
              <button style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: "16px",
                color: "#1A1A1A",
                letterSpacing: "0.02em",
                fontWeight: 400
              }} className="text-left hover:text-red-800 transition-colors">Sign Up</button>
            </div>
            
            <div className="absolute top-0 right-0 w-px h-6 bg-red-800 opacity-20"></div>
            <div className="absolute top-0 right-0 w-6 h-px bg-red-800 opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-px h-6 bg-red-800 opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-6 h-px bg-red-800 opacity-20"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CrosshairFrameNavigation;