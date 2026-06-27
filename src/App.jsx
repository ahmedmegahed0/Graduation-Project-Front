import React, { useEffect } from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import { ThemeProvider, useThemeContext } from './context/ThemeContext';
import AppRoutes from './routes/AppRoutes';
import { CollegeProvider } from './context/CollegeContext';
import { FacultyProvider } from './context/FacultyContext';
import { AuthProvider } from './context/AuthContext';
import { GlobalDataProvider } from './context/GlobalDataContext';

// This component listens to route changes and updates the themeMode accordingly
const RouteThemeManager = () => {
  const location = useLocation();
  const { toggleThemeMode } = useThemeContext();

  useEffect(() => {
    // Remove preloader after a slight delay for better UX
    const preloader = document.getElementById('startup-preloader');
    if (preloader) {
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        setTimeout(() => {
          preloader.remove();
        }, 800);
      }, 1500); // 1.5 seconds display minimum for chic effect
    }
  }, []);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    // If the path includes /college or is a dashboard that requires blue theme, we set it to blue
    if (location.pathname.startsWith('/college') || location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/student') || location.pathname.startsWith('/faculty')) {
      toggleThemeMode('blue');
    } else {
      toggleThemeMode('gold');
    }
  }, [location.pathname, toggleThemeMode]);

  return null;
};

function App() {
  return (
    <ThemeProvider>
      <GlobalDataProvider>
        <CollegeProvider>
          <FacultyProvider>
            <AuthProvider>
              <Router>
                <RouteThemeManager />
                <AppRoutes />
              </Router>
            </AuthProvider>
          </FacultyProvider>
        </CollegeProvider>
      </GlobalDataProvider>
    </ThemeProvider>
  );
}

export default App;
