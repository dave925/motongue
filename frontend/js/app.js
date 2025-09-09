/**
 * Main Application Entry Point
 * Handles app initialization and global configuration
 */
window.App = (function () {
  'use strict';

  var config = {
    name: 'Akwaaba Languages',
    version: '1.0.0',
    apiBaseUrl: '/api',
    debug: false
  };

  function init() {
    // Initialize theme
    UI.mountLayout();
    
    // Don't initialize router - it interferes with normal navigation
    // if (window.Router) {
    //   Router.init();
    // }
    
    // Register service worker for PWA functionality
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./service-worker.js')
        .then(function(registration) {
          if (config.debug) {
            console.log('ServiceWorker registered:', registration);
          }
        })
        .catch(function(error) {
          if (config.debug) {
            console.log('ServiceWorker registration failed:', error);
          }
        });
    }
    
    // Handle authentication redirects
    handleAuthRedirects();
  }

  function handleAuthRedirects() {
    var path = window.location.pathname.toLowerCase();
    var isAuthPage = path.includes('login') || path.includes('register');
    var isProtectedPage = path.includes('/pages/') || path.includes('home.html');
    
    if (isProtectedPage && !Auth.isAuthenticated()) {
      var loginPath = path.includes('/pages/') ? '../login.html' : './login.html';
      window.location.replace(loginPath);
    } else if (isAuthPage && Auth.isAuthenticated()) {
      window.location.replace('./home.html');
    }
  }

  function getConfig() {
    return config;
  }

  // Auto-initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return {
    init: init,
    config: getConfig
  };
})();