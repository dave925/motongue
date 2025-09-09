window.Validators = (function () {
  function required(v) { return !!(v && String(v).trim().length); }
  function minLen(v, n) { return (v || '').length >= n; }
  function email(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').toLowerCase()); }
  function phone(v) { return /^[+]?\d[\d\s-]{7,}$/.test(String(v || '')); }
  function username(v) { return /^[a-zA-Z0-9_]{3,20}$/.test(String(v || '')); }
  return { required: required, minLen: minLen, email: email, phone: phone, username: username };
})();


