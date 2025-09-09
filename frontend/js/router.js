/**
 * Simple Client-Side Router
 * Handles navigation and route management
 */
window.Router = (function () {
  'use strict';

  var routes = {};
  var currentRoute = null;
  var defaultRoute = '/';

  function addRoute(path, handler) {
    routes[path] = handler;
  }

  function removeRoute(path) {
    delete routes[path];
  }

  function navigate(path, replace) {
    if (replace) {
      history.replaceState(null, '', path);
    } else {
      history.pushState(null, '', path);
    }
    handleRoute(path);
  }

  function handleRoute(path) {
    path = path || window.location.pathname;
    currentRoute = path;

    // Find matching route
    var handler = routes[path] || routes[defaultRoute];
    
    if (handler && typeof handler === 'function') {
      try {
        handler(path);
      } catch (error) {
        console.error('Route handler error:', error);
      }
    }
  }

  function getCurrentRoute() {
    return currentRoute;
  }

  function init() {
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function() {
      handleRoute(window.location.pathname);
    });

    // Handle initial route
    handleRoute(window.location.pathname);

    // Intercept link clicks for SPA navigation
    document.addEventListener('click', function(e) {
      var target = e.target;
      
      // Find the closest anchor tag
      while (target && target.tagName !== 'A') {
        target = target.parentElement;
      }
      
      if (target && target.tagName === 'A') {
        var href = target.getAttribute('href');
        
        // Only handle internal links
        if (href && href.startsWith('/') && !href.startsWith('//')) {
          e.preventDefault();
          navigate(href);
        }
      }
    });
  }

  // Default routes for common pages
  addRoute('/', function() {
    // Home page logic
    if (Auth && Auth.isAuthenticated()) {
      navigate('/pages/dashboard.html', true);
    }
  });

  addRoute('/login.html', function() {
    if (Auth && Auth.isAuthenticated()) {
      navigate('/pages/dashboard.html', true);
    }
  });

  addRoute('/register.html', function() {
    if (Auth && Auth.isAuthenticated()) {
      navigate('/pages/dashboard.html', true);
    }
  });

  addRoute('/pages/dashboard.html', function() {
    if (Auth && !Auth.isAuthenticated()) {
      navigate('/login.html', true);
    }
  });

  return {
    init: init,
    addRoute: addRoute,
    removeRoute: removeRoute,
    navigate: navigate,
    getCurrentRoute: getCurrentRoute
  };
})();