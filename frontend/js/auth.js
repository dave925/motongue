window.Auth = (function () {
  var SESSION_KEY = 'auth_session';
  var USER_KEY = 'auth_user';
  var API_BASE = 'http://127.0.0.1/GHL/backend/api';
  var csrfToken = null;

  function storeSession(remember) {
    try {
      var sessionData = { authenticated: true, timestamp: Date.now() };
      if (remember) localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
    } catch (e) {}
  }

  function getSession() {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function clearSession() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(USER_KEY);
      localStorage.removeItem(USER_KEY);
    } catch (e) {}
  }

  function isAuthenticated() { 
    var session = getSession();
    return !!(session && session.authenticated);
  }

  function storeUser(user) {
    try { 
      sessionStorage.setItem(USER_KEY, JSON.stringify(user)); 
      localStorage.setItem(USER_KEY, JSON.stringify(user)); 
    } catch (e) {}
  }

  function getUser() {
    try {
      var raw = sessionStorage.getItem(USER_KEY) || localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function getCsrfToken() {
    return new Promise(function(resolve, reject) {
      // Always fetch a fresh CSRF token for each request
      fetch(API_BASE + '/csrf.php', {
        method: 'GET',
        credentials: 'include'
      })
      .then(function(response) { 
        if (!response.ok) {
          throw new Error('Failed to get CSRF token');
        }
        return response.json(); 
      })
      .then(function(data) {
        csrfToken = data.csrf_token;
        resolve(csrfToken);
      })
      .catch(reject);
    });
  }

  function apiRequest(endpoint, data) {
    return getCsrfToken().then(function(token) {
      return fetch(API_BASE + endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': token
        },
        credentials: 'include',
        body: JSON.stringify(data)
      });
    }).catch(function(error) {
      console.error('API Request failed:', error);
      throw error;
    });
  }

  function login(identity, password, opts) {
    return new Promise(function(resolve, reject) {
      if (!identity || !password) {
        resolve(false);
        return;
      }

      apiRequest('/login.php', {
        identity: identity,
        password: password
      })
      .then(function(response) {
        if (!response.ok) {
          resolve(false);
          return;
        }
        return response.json();
      })
      .then(function(data) {
        if (data && data.ok && data.user) {
          storeSession(opts && opts.remember);
          storeUser(data.user);
          resolve(true);
        } else {
          resolve(false);
        }
      })
      .catch(function() {
        resolve(false);
      });
    });
  }

  function register(data) {
    return new Promise(function(resolve, reject) {
      if (!data.name || !data.email || !data.username || !data.password) {
        reject(new Error('All fields are required'));
        return;
      }

      apiRequest('/register.php', {
        name: data.name,
        email: data.email,
        username: data.username,
        phone: data.phone,
        password: data.password
      })
      .then(function(response) {
        if (!response.ok) {
          return response.json().then(function(err) {
            throw new Error(err.error || 'Registration failed');
          });
        }
        return response.json();
      })
      .then(function(result) {
        if (result && result.ok && result.user) {
          storeSession(true);
          storeUser(result.user);
          resolve(true);
        } else {
          reject(new Error('Registration failed'));
        }
      })
      .catch(reject);
    });
  }

  function logout() {
    return new Promise(function(resolve) {
      fetch(API_BASE + '/logout.php', {
        method: 'POST',
        credentials: 'include'
      })
      .then(function() {
        clearSession();
        resolve();
      })
      .catch(function() {
        clearSession();
        resolve();
      });
    });
  }

  function guard() {
    if (!isAuthenticated()) {
      // Determine correct path to login based on current location
      var currentPath = window.location.pathname;
      var loginPath = currentPath.includes('/pages/') ? '../login.html' : './login.html';
      window.location.replace(loginPath);
      return false;
    }
    return true;
  }

  function redirectIfAuthenticated(url) {
    if (isAuthenticated()) window.location.replace(url || './home.html');
  }

  return { 
    login: login, 
    register: register, 
    logout: logout,
    isAuthenticated: isAuthenticated, 
    guard: guard, 
    redirectIfAuthenticated: redirectIfAuthenticated, 
    getUser: getUser 
  };
})();


