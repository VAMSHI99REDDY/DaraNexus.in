import React, { useState } from 'react';
import { Layout } from './Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Careers } from './pages/Careers';
import { Contact } from './pages/Contact';

export default function App() {
  // State to track if the intro video should be in the DOM
  const [showIntro, setShowIntro] = useState(true);
  // State to trigger the CSS fade out
  const [fadeOut, setFadeOut] = useState(false);

  // Function to dismiss the video smoothly and reveal the site
  const handleVideoEnd = () => {
    setFadeOut(true);
    // Wait for the duration of the CSS fade out transition before removing from DOM
    setTimeout(() => {
      setShowIntro(false);
    }, 1000); // 1-second fade out
  };

  return (
    <>
      {/* 1. Render the Intro Video with fade-out capability */}
      {showIntro && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'black',
            zIndex: 9999,
            transition: 'opacity 1s ease-in-out',
            opacity: fadeOut ? 0 : 1,
            pointerEvents: fadeOut ? 'none' : 'auto', // Prevent clicks while fading
          }}
        >
          <video
            src="/intro.mp4" // Grabs the video directly from your public folder
            autoPlay
            muted // Most browsers strictly require muted for autoplay to work
            playsInline
            preload="auto" // Helps buffer the video faster for smoother playback startup
            onEnded={handleVideoEnd} // Triggers when the video is completely finished
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />

          {/* Optional Skip Button for better User Experience */}
          <button
            onClick={handleVideoEnd}
            style={{
              position: 'absolute',
              bottom: '40px',
              right: '40px',
              padding: '10px 20px',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: '1px solid white',
              borderRadius: '5px',
              cursor: 'pointer',
              zIndex: 10000,
              transition: 'background-color 0.3s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.4)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)')}
          >
            Skip
          </button>
        </div>
      )}

      {/* 2. Render your main website smoothly underneath the video so it is ready */}
      <Layout>
        <Home />
        <About />
        <Services />
        <Careers />
        <Contact />
      </Layout>
    </>
  );
}