/* =========================================================
   RAILYARD — shared application logic
   Uses localStorage as a stand-in "database" for this
   front-end-only Sprint 1 build (US_UI_001/002/003).
   ========================================================= */

const DB_KEYS = {
  USERS: 'railyard_users',
  SESSION: 'railyard_session',
  BOOKINGS: 'railyard_bookings',
  TRAINS: 'railyard_trains',
  SEATS: 'railyard_seats'
};

/* ---------- Seed data ---------- */
const SEED_TRAINS = [
  { id: 'T1024', name: 'Coromandel Express', from: 'Chennai', to: 'Kolkata', date: null, depart: '06:10', arrive: '19:40', classes: { 'Sleeper': 40, 'AC Tier 2': 12, 'AC Tier 1': 4 }, fare: { 'Sleeper': 620, 'AC Tier 2': 1450, 'AC Tier 1': 2600 } },
  { id: 'T2091', name: 'Rajdhani Express', from: 'Delhi', to: 'Mumbai', date: null, depart: '16:25', arrive: '08:15', classes: { 'Sleeper': 0, 'AC Tier 2': 6, 'AC Tier 1': 2 }, fare: { 'Sleeper': 0, 'AC Tier 2': 1980, 'AC Tier 1': 3400 } },
  { id: 'T3355', name: 'Shatabdi Express', from: 'Chennai', to: 'Bengaluru', date: null, depart: '06:00', arrive: '11:00', classes: { 'Sleeper': 18, 'AC Tier 2': 22, 'AC Tier 1': 9 }, fare: { 'Sleeper': 340, 'AC Tier 2': 780, 'AC Tier 1': 1300 } },
  { id: 'T4410', name: 'Duronto Express', from: 'Kolkata', to: 'Delhi', date: null, depart: '11:45', arrive: '13:20', classes: { 'Sleeper': 3, 'AC Tier 2': 0, 'AC Tier 1': 5 }, fare: { 'Sleeper': 710, 'AC Tier 2': 0, 'AC Tier 1': 2900 } },
  { id: 'T5502', name: 'Garib Rath', from: 'Mumbai', to: 'Chennai', date: null, depart: '20:15', arrive: '22:05', classes: { 'Sleeper': 55, 'AC Tier 2': 30, 'AC Tier 1': 0 }, fare: { 'Sleeper': 480, 'AC Tier 2': 990, 'AC Tier 1': 0 } },
  { id: 'T6120', name: 'Tejas Express', from: 'Bengaluru', to: 'Delhi', date: null, depart: '05:30', arrive: '21:10', classes: { 'Sleeper': 9, 'AC Tier 2': 15, 'AC Tier 1': 6 }, fare: { 'Sleeper': 690, 'AC Tier 2': 1620, 'AC Tier 1': 2750 } }
];

function seedIfEmpty() {
  if (!localStorage.getItem(DB_KEYS.TRAINS)) {
    localStorage.setItem(DB_KEYS.TRAINS, JSON.stringify(SEED_TRAINS));
  }
  if (!localStorage.getItem(DB_KEYS.USERS)) {
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(DB_KEYS.BOOKINGS)) {
    localStorage.setItem(DB_KEYS.BOOKINGS, JSON.stringify([]));
  }
}
seedIfEmpty();

/* ---------- Storage helpers ---------- */
const Store = {
  get(key) { try { return JSON.parse(localStorage.getItem(key)) || []; } catch (e) { return []; } },
  set(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
};

/* ---------- Auth ---------- */
const Auth = {
  register(user) {
    const users = Store.get(DB_KEYS.USERS);
    if (users.some(u => u.email.toLowerCase() === user.email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }
    users.push(user);
    Store.set(DB_KEYS.USERS, users);
  },
  login(email, password) {
    const users = Store.get(DB_KEYS.USERS);
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) throw new Error('Incorrect email or password.');
    localStorage.setItem(DB_KEYS.SESSION, JSON.stringify({ email: user.email, username: user.username }));
    return user;
  },
  logout() { localStorage.removeItem(DB_KEYS.SESSION); },
  current() { try { return JSON.parse(localStorage.getItem(DB_KEYS.SESSION)); } catch (e) { return null; } },
  requireLogin() {
    const session = Auth.current();
    if (!session) { window.location.href = 'login.html'; return null; }
    return session;
  }
};

/* ---------- Validators ---------- */
const Validate = {
  username: v => v.trim().length >= 6 && /^[A-Za-z][A-Za-z0-9]*$/.test(v.trim()),
  password: v => /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(v),
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
  mobile: v => /^[0-9]{10}$/.test(v),
  aadhaar: v => v.trim().length > 0,
  notEmpty: v => v.trim().length > 0
};

function showFieldError(fieldEl, show) {
  fieldEl.classList.toggle('invalid', show);
  fieldEl.classList.toggle('valid', !show);
}

/* ---------- Nav / topbar behavior ---------- */
function initTopbar() {
  const btn = document.querySelector('.hamburger');
  const nav = document.querySelector('.topbar nav');
  if (btn && nav) btn.addEventListener('click', () => nav.classList.toggle('open'));
  const session = Auth.current();
  const chip = document.querySelector('.user-chip');
  if (chip && session) chip.textContent = session.username;
  const logoutLink = document.querySelector('[data-logout]');
  if (logoutLink) logoutLink.addEventListener('click', (e) => { e.preventDefault(); Auth.logout(); window.location.href = 'login.html'; });
}

/* ---------- Misc ---------- */
function fmtCurrency(n) { return '₹' + Number(n).toLocaleString('en-IN'); }
function seatBadgeClass(n) { return n === 0 ? 'full' : n <= 6 ? 'low' : 'avail'; }
function genPNR() { return 'RY' + Math.floor(100000 + Math.random() * 900000); }
function todayISO() { return new Date().toISOString().split('T')[0]; }
