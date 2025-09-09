window.UI = (function () {
  function getPrefix() {
    var p = location.pathname;
    return (p.indexOf('/pages/') !== -1 || p.indexOf('/admin/') !== -1) ? '..' : '.';
  }
  function get(path) {
    var url = getPrefix() + '/' + path.replace(/^\//, '');
    return fetch(url).then(function (r) { return r.text(); });
  }

  function mountHeader() {
    return get('components/header.html').then(function (html) {
      var header = document.getElementById('header');
      if (header) header.innerHTML = html;
      bindHeader();
    });
  }

  function mountFooter() {
    return get('components/footer.html').then(function (html) {
      var footer = document.getElementById('footer');
      if (footer) footer.innerHTML = html;
      var y = document.getElementById('year');
      if (y) y.textContent = String(new Date().getFullYear());
    });
  }

  function bindHeader() {
    // Fix nav links to be relative from current depth
    try {
      var prefix = getPrefix();
      var navLinks = document.querySelectorAll('[data-nav]');
      var currentPath = window.location.pathname.toLowerCase();
      
      Array.prototype.forEach.call(navLinks, function (a) {
        var href = a.getAttribute('href') || '';
        // Handle absolute paths starting with /
        if (href.startsWith('/')) {
          href = href.substring(1); // Remove leading slash
        }
        // Set the correct relative path
        a.setAttribute('href', prefix + '/' + href);
        
        // Add active class to current page
        var linkPath = (prefix + '/' + href).toLowerCase();
        if (currentPath.includes(href.toLowerCase()) || 
            (href === 'home.html' && (currentPath.endsWith('/') || currentPath.includes('home')))) {
          a.classList.add('active');
        }
      });
    } catch (e) {}
    // On auth pages, hide app navigation if not logged in
    try {
      var token = (function(){
        try { return sessionStorage.getItem('auth_token') || localStorage.getItem('auth_token'); } catch (e) { return null; }
      })();
      var p = location.pathname.toLowerCase();
      var isAuthPage = p.endsWith('/index.html') || p.endsWith('/login.html') || p.endsWith('/register.html') || /\/frontend\/?$/.test(p) || p === '/';
      if (!Auth.isAuthenticated() && isAuthPage) {
        var nav = document.querySelector('.nav-links');
        if (nav) {
          nav.innerHTML = '<button class="btn ghost" id="themeToggle" aria-label="Toggle dark mode">🌙</button>';
        }
      }
    } catch (e) {}
    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      // Set initial symbol based on current theme
      var currentTheme = document.documentElement.getAttribute('data-theme');
      themeBtn.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
      
      themeBtn.addEventListener('click', function () {
        var html = document.documentElement;
        var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
        try { localStorage.setItem('theme', next); } catch (e) {}
      });
    }
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        Auth.logout().then(function() {
          // Determine correct path to login based on current location
          var currentPath = window.location.pathname;
          var loginPath = currentPath.includes('/pages/') ? '../login.html' : './login.html';
          window.location.href = loginPath;
        });
      });
    }
  }

  function initTheme() {
    try {
      var saved = localStorage.getItem('theme');
      if (saved) document.documentElement.setAttribute('data-theme', saved);
    } catch (e) {}
  }

  function mountLayout() {
    initTheme();
    return Promise.all([mountHeader(), mountFooter()]);
  }

  return { mountLayout: mountLayout };
})();


