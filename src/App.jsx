import { useState } from 'react';
import './App.css';

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhyUs } from './components/WhyUs';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { ActivityDetail } from './components/ActivityDetail';

function App() {
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [savedScrollPosition, setSavedScrollPosition] = useState(0);
  const [isPageLoading, setIsPageLoading] = useState(false);

  const handleActivitySelect = (activity) => {
    setSavedScrollPosition(window.scrollY);
    setIsPageLoading(true);
    
    // Simulate loading external high-res photos
    setTimeout(() => {
      setSelectedActivity(activity);
      setIsPageLoading(false);
    }, 800);
  };

  const handleBackToHome = () => {
    setIsPageLoading(true);
    setTimeout(() => {
      setSelectedActivity(null);
      setIsPageLoading(false);
      // Use requestAnimationFrame to ensure the browser has painted display: block before scrolling
      requestAnimationFrame(() => {
        window.scrollTo({ top: savedScrollPosition, behavior: 'instant' });
      });
    }, 500);
  };


  return (
    <>
      <div className={`loading-screen ${isPageLoading ? 'visible' : ''}`}>
        <div className="spinner"></div>
        <div className="loading-text">載入中...</div>
      </div>

      {selectedActivity && !isPageLoading && (
        <div className="app-container page-fade-in">
          <ActivityDetail 
            activity={selectedActivity} 
            onBack={handleBackToHome} 
          />
          <Footer />
        </div>
      )}

      {/* Render Header outside of app-container so that CSS transform on app-container doesn't break position:fixed */}
      <div style={{ display: (selectedActivity || isPageLoading) ? 'none' : 'block' }}>
        <Header />
      </div>

      <div 
        className={`app-container ${(!selectedActivity && !isPageLoading) ? 'page-fade-in' : ''}`} 
        style={{ display: (selectedActivity || isPageLoading) ? 'none' : 'block' }}
      >
        <Hero />
        <WhyUs />
        
        {/* Anchor points for scrolling */}
        <div id="services"></div> 
        <div id="environment"></div> 
        <div id="profile"></div>
        
        <Gallery onActivitySelect={handleActivitySelect} />
        <Testimonials />
        <Footer />
      </div>
    </>
  );
}

export default App;
