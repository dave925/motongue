window.MockApi = (function () {
  var BOOKING_KEY = 'mock_bookings';
  var PAYMENT_KEY = 'mock_payments';

  function load(key) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : []; } catch (e) { return []; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function createBooking(b) {
    var list = load(BOOKING_KEY);
    b.id = Date.now();
    list.push(b);
    save(BOOKING_KEY, list);
    return b;
  }
  function listBookings(userEmail) {
    var list = load(BOOKING_KEY);
    return list.filter(function (x) { return !userEmail || x.userEmail === userEmail; });
  }
  function cancelBooking(id) {
    var list = load(BOOKING_KEY).filter(function (x) { return x.id !== id; });
    save(BOOKING_KEY, list);
  }

  function listPayments(userEmail) {
    var list = load(PAYMENT_KEY);
    return list.filter(function (x) { return !userEmail || x.userEmail === userEmail; });
  }
  function addPayment(p) {
    var list = load(PAYMENT_KEY);
    p.id = Date.now();
    list.push(p);
    save(PAYMENT_KEY, list);
    return p;
  }

  return { createBooking: createBooking, listBookings: listBookings, cancelBooking: cancelBooking, listPayments: listPayments, addPayment: addPayment };
})();


