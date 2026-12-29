/* Expenses — personal expense tracker. Data lives in Supabase, reached only through token-checked functions. */
(function () {
  'use strict';

  var SB = 'https://cxwgpmnmohlvnzumvneo.supabase.co';
  var KEY = 'sb_publishable_pTFm52fuqLOYSC3QbRs5dQ_fZyNZWPj';
  var VERSION = '1.8';
  var CATS = ['Food out', 'Supermarket', 'Coffee', 'Drinks', 'Tobacco', 'Shopping', 'Beauty', 'Workout', 'Health', 'Car', 'Taxi', 'Rent', 'Phone', 'Laundry', 'Travel', 'Work', 'Other'];
  var CICON = {"Food out": "<path d=\"M19 3v12h-5c-.023 -3.681 .184 -7.406 5 -12m0 12v6h-1v-3m-10 -14v17m-3 -17v3a3 3 0 1 0 6 0v-3\" />", "Supermarket": "<path d=\"M4 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M15 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M17 17h-11v-14h-2\" /> <path d=\"M6 5l14 1l-1 7h-13\" />", "Coffee": "<path d=\"M3 14c.83 .642 2.077 1.017 3.5 1c1.423 .017 2.67 -.358 3.5 -1c.83 -.642 2.077 -1.017 3.5 -1c1.423 -.017 2.67 .358 3.5 1\" /> <path d=\"M8 3a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2\" /> <path d=\"M12 3a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2\" /> <path d=\"M3 10h14v5a6 6 0 0 1 -6 6h-2a6 6 0 0 1 -6 -6v-5\" /> <path d=\"M16.746 16.726a3 3 0 1 0 .252 -5.555\" />", "Drinks": "<path d=\"M8 21h8\" /> <path d=\"M12 15v6\" /> <path d=\"M5 5a7 2 0 1 0 14 0a7 2 0 1 0 -14 0\" /> <path d=\"M5 5v.388c0 .432 .126 .853 .362 1.206l5 7.509c.633 .951 1.88 1.183 2.785 .517c.191 -.141 .358 -.316 .491 -.517l5 -7.509c.236 -.353 .362 -.774 .362 -1.206v-.388\" />", "Tobacco": "<path d=\"M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.294 -2.333 5.588c0 3.704 3.134 6.706 7 6.706c3.866 0 7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235\" />", "Shopping": "<path d=\"M6.331 8h11.339a2 2 0 0 1 1.977 2.304l-1.255 8.152a3 3 0 0 1 -2.966 2.544h-6.852a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304\" /> <path d=\"M9 11v-5a3 3 0 0 1 6 0v5\" />", "Beauty": "<path d=\"M10 6v3\" /> <path d=\"M14 6v3\" /> <path d=\"M5 11a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -8\" /> <path d=\"M10 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M9 3h6v3h-6l0 -3\" />", "Workout": "<path d=\"M2 12h1\" /> <path d=\"M6 8h-2a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2\" /> <path d=\"M6 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1\" /> <path d=\"M9 12h6\" /> <path d=\"M15 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1\" /> <path d=\"M18 8h2a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-2\" /> <path d=\"M22 12h-1\" />", "Health": "<path d=\"M6 4h-1a2 2 0 0 0 -2 2v3.5a5.5 5.5 0 0 0 11 0v-3.5a2 2 0 0 0 -2 -2h-1\" /> <path d=\"M8 15a6 6 0 1 0 12 0v-3\" /> <path d=\"M11 3v2\" /> <path d=\"M6 3v2\" /> <path d=\"M18 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" />", "Car": "<path d=\"M14 11h1a2 2 0 0 1 2 2v3a1.5 1.5 0 0 0 3 0v-7l-3 -3\" /> <path d=\"M4 20v-14a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v14\" /> <path d=\"M3 20l12 0\" /> <path d=\"M18 7v1a1 1 0 0 0 1 1h1\" /> <path d=\"M4 11l10 0\" />", "Taxi": "<path d=\"M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5\" />", "Rent": "<path d=\"M5 12l-2 0l9 -9l9 9l-2 0\" /> <path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7\" /> <path d=\"M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6\" />", "Phone": "<path d=\"M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-14\" /> <path d=\"M11 4h2\" /> <path d=\"M12 17v.01\" />", "Laundry": "<path d=\"M5 5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -14\" /> <path d=\"M8 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0\" /> <path d=\"M8 6h.01\" /> <path d=\"M11 6h.01\" /> <path d=\"M14 6h2\" /> <path d=\"M8 14c1.333 -.667 2.667 -.667 4 0c1.333 .667 2.667 .667 4 0\" />", "Travel": "<path d=\"M16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2 -7h-4l-2 2h-3l2 -4l-2 -4h3l2 2h4l-2 -7h3l4 7\" />", "Work": "<path d=\"M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9\" /> <path d=\"M8 7v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2\" /> <path d=\"M12 12l0 .01\" /> <path d=\"M3 13a20 20 0 0 0 18 0\" />", "Other": "<path d=\"M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> <path d=\"M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> <path d=\"M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" />"};
  function cl(c) { return c; }
  function catIcon(c, cls) { var p = CICON[c] || CICON['Other']; return '<span class="cicon' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg></span>'; }
  var CURS = ['QAR', 'AED', 'USD', 'EUR', 'SAR', 'GBP', 'BHD', 'OMR', 'KWD'];
  var RATES = { QAR: 1, AED: 0.99115, USD: 3.64, SAR: 0.970667, BHD: 9.68, OMR: 9.4545, KWD: 11.85, EUR: 4.2, GBP: 4.9 };
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // ---------- storage ----------
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem('exp_' + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('exp_' + k, JSON.stringify(v)); } catch (e) { } },
    del: function (k) { try { localStorage.removeItem('exp_' + k); } catch (e) { } }
  };
  var token = store.get('token');
  var km = location.hash.match(/k=([a-f0-9]{20,})/i);
  if (km) { token = km[1]; store.set('token', token); history.replaceState(null, '', location.pathname + '#/period'); }

  var now = new Date();
  var state = { y: now.getFullYear(), m: now.getMonth(), year: now.getFullYear(), offline: false, selDay: null, cur: store.get('cur') === 'EUR' ? 'EUR' : 'QAR', open: {} };

  // ---------- helpers ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { return iso(new Date()); }
  function parseISO(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function monthRange(y, m) { return [iso(new Date(y, m, 1)), iso(new Date(y, m + 1, 0))]; }
  function num(v) { var n = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isNaN(n) ? 0 : n; }
  function r2(n) { return Math.round(n * 100) / 100; }
  function fmt(n) { return Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function fmt0(n) { return Math.round(n || 0).toLocaleString('en-US'); }
  function compact(n) { n = n || 0; if (n >= 10000) return Math.round(n / 1000) + 'k'; if (n >= 1000) return (n / 1000).toFixed(1).replace('.0', '') + 'k'; return String(Math.round(n)); }
  function personal(e) { return e.status === 'done' && e.category !== 'Work'; }
  function sum(list, f) { return list.reduce(function (a, e) { return a + (f ? f(e) : val(e)); }, 0); }
  function shortDate(s) { var d = parseISO(s); return DAYS[d.getDay()].slice(0, 3) + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()].slice(0, 3); }
  function longDate(s) { var d = parseISO(s); return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; }
  function timeOf(at) { if (!at) return ''; var d = new Date(at); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function money(e) { return fmt(e.amount) + ' ' + e.currency; }
  // amounts are shown in the currency chosen at the top (QAR or EUR); a payment made in that currency keeps its exact amount
  function conv(a, from) { return from === state.cur ? a : a * (RATES[from] || 1) / RATES[state.cur]; }
  function val(e) { return e.currency === state.cur ? num(e.amount) : state.cur === 'QAR' ? num(e.qar) : num(e.qar) / RATES[state.cur]; }
  function shopKey(m) { return String(m || '').toLowerCase().replace(/[0-9#*]+/g, ' ').replace(/\s+/g, ' ').trim(); }

  var I = {
    period: '<path d="M4 6h16M4 12h16M4 18h10" stroke-linecap="round"/>',
    month: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    year: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 2.9-1.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    left: '<path d="M15 5l-7 7 7 7" stroke-linecap="round" stroke-linejoin="round"/>',
    right: '<path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5" stroke-linecap="round" stroke-linejoin="round"/>',
    down: '<path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/>',
    plus: '<path d="M12 5v14M5 12h14" stroke-linecap="round"/>',
    pin: '<path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6" stroke-linecap="round" stroke-linejoin="round"/>',
    x: '<path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  function svg(p, w) { return '<svg viewBox="0 0 24 24" width="' + (w || 22) + '" height="' + (w || 22) + '" fill="none" stroke="currentColor" stroke-width="1.8">' + p + '</svg>'; }

  function toast(msg) {
    var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }
  function modal(html, onMount) {
    var root = document.getElementById('modal-root');
    root.innerHTML = '<div class="overlay"><div class="sheet" role="dialog" aria-modal="true">' + html + '</div></div>';
    var ov = root.firstChild;
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('[data-close-btn]')) closeModal(); });
    if (onMount) onMount(ov.firstChild);
  }
  function closeModal() { document.getElementById('modal-root').innerHTML = ''; }

  // ---------- API ----------
  function rpc(fn, args, cacheKey) {
    var body = { p_token: token };
    for (var k in (args || {})) body[k] = args[k];
    return fetch(SB + '/rest/v1/rpc/' + fn, {
      method: 'POST', headers: { 'apikey': KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { var e = new Error(j.message || ('Error ' + r.status)); e.status = r.status; throw e; });
      return r.json();
    }).then(function (j) {
      if (cacheKey) { store.set('c_' + cacheKey, j); state.offline = false; }
      return j;
    }, function (e) {
      if (cacheKey && e.status === undefined) { var c = store.get('c_' + cacheKey); if (c) { state.offline = true; return c; } }
      throw e;
    });
  }
  function fail(e) { toast(e && e.status === undefined ? 'No connection. Try again.' : (e && e.message === 'not allowed' ? 'Key not valid. Check Settings.' : 'Something went wrong: ' + (e && e.message))); }

  // look up what is at the payment's location (OpenStreetMap): the shop's name and, if no category was guessed, a proposal from the kind of place
  var looked = {};
  var KIND = [
    [/^(restaurant|fast_food|food_court|ice_cream|biergarten)$/, 'Food out'], [/^(cafe|coffee)$/, 'Coffee'], [/^(bar|pub|nightclub|alcohol|wine|beverages)$/, 'Drinks'],
    [/^(supermarket|convenience|greengrocer|butcher|bakery|deli|grocery|general|kiosk|seafood|dairy)$/, 'Supermarket'], [/^(tobacco|e-cigarette)$/, 'Tobacco'],
    [/^(pharmacy|chemist|clinic|hospital|doctors|dentist|optician|medical_supply)$/, 'Health'], [/^(hairdresser|beauty|cosmetics|perfumery|massage|nail_salon)$/, 'Beauty'],
    [/^(fitness_centre|sports_centre|sports|gym|swimming_pool|pitch)$/, 'Workout'], [/^(fuel|parking|car_wash|car_repair|car|tyres|car_parts|charging_station)$/, 'Car'], [/^(taxi)$/, 'Taxi'],
    [/^(mobile_phone|telecommunication)$/, 'Phone'], [/^(laundry|dry_cleaning)$/, 'Laundry'],
    [/^(mall|department_store|clothes|shoes|electronics|jewelry|furniture|gift|toys|books|bag|boutique|houseware|doityourself|hardware|variety_store|sports_goods)$/, 'Shopping']
  ];
  function kindHint(j) {
    var a = j.address || {}, t = [j.type, a.shop, a.amenity, a.leisure].filter(Boolean);
    for (var i = 0; i < t.length; i++) for (var k = 0; k < KIND.length; k++) if (KIND[k][0].test(t[i])) return KIND[k][1];
    return null;
  }
  function lookupPlaces(list) {
    list.filter(function (e) { return e.lat != null && e.lng != null && (!e.place || !e.category) && !looked[e.id]; }).slice(0, 3).forEach(function (e, i) {
      looked[e.id] = 1;
      setTimeout(function () {
        fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&addressdetails=1&accept-language=en&lat=' + e.lat + '&lon=' + e.lng)
          .then(function (r) { return r.json(); }).then(function (j) {
            var a = j.address || {};
            var name = j.name || a.shop || a.amenity || a.building || '';
            var addr = [a.road, a.neighbourhood || a.suburb || a.quarter, a.city || a.town || a.state].filter(Boolean).join(', ');
            var hint = e.category ? null : kindHint(j);
            if (!name && !addr && !hint) return;
            return rpc('set_place_hint', { p_id: e.id, p_place: e.place ? null : (name || null), p_address: e.address ? null : addr, p_hint: hint })
              .then(function () { refresh(); });
          }).catch(function () { });
      }, i * 1100);
    });
  }

  // ---------- data ----------
  var cache = { budget: store.get('c_budget'), pending: null, month: null, monthKey: '', year: null, yearKey: '' };
  function loadPending() { return rpc('list_pending', {}, 'pending').then(function (j) { cache.pending = j; lookupPlaces(j); return j; }); }
  function loadBudget() { return rpc('get_budget', {}, 'budget').then(function (j) { cache.budget = j; return j; }); }
  function loadMonth(y, m) {
    var r = monthRange(y, m), key = y + '-' + m;
    return rpc('list_range', { p_from: r[0], p_to: r[1] }, 'm' + key).then(function (j) { cache.month = j; cache.monthKey = key; return j; });
  }
  function loadYear(y) {
    return rpc('list_range', { p_from: y + '-01-01', p_to: y + '-12-31' }, 'y' + y).then(function (j) { cache.year = j; cache.yearKey = String(y); return j; });
  }

  // ---------- shared pieces ----------
  function monthBar() {
    return '<div class="monthbar"><button class="iconbtn" data-act="mprev" aria-label="Previous month">' + svg(I.left) + '</button>' +
      '<div class="t">' + MONTHS[state.m] + ' ' + state.y + '</div>' +
      '<button class="iconbtn" data-act="mnext" aria-label="Next month">' + svg(I.right) + '</button></div>';
  }
  function byCategory(list) {
    var t = {};
    list.filter(function (e) { return e.status === 'done'; }).forEach(function (e) { t[e.category || 'Other'] = (t[e.category || 'Other'] || 0) + val(e); });
    return Object.keys(t).map(function (c) { return { c: c, v: t[c] }; }).sort(function (a, b) {
      if ((a.c === 'Work') !== (b.c === 'Work')) return a.c === 'Work' ? 1 : -1; return b.v - a.v;
    });
  }
  function catList(list, scope) {
    var rows = byCategory(list);
    if (!rows.length) return '<div class="card"><div class="empty">Nothing classified yet.</div></div>';
    var max = Math.max.apply(null, rows.map(function (r) { return r.v; })), pers = sum(list.filter(personal));
    return '<div class="card clip">' + rows.map(function (r) {
      var pct = r.c === 'Work' || !pers ? '' : ' <span class="muted small">' + Math.round(r.v / pers * 100) + '%</span>';
      var lim = scope === 'month' && cache.budget && cache.budget.limits ? num(cache.budget.limits[r.c]) : 0, cap = lim ? conv(lim, cache.budget.currency) : 0;
      if (cap) pct = ' <span class="muted small">of ' + fmt0(cap) + '</span>';
      return '<button class="catrow' + (r.c === 'Work' ? ' work' : '') + '" data-act="cat" data-c="' + esc(r.c) + '" data-scope="' + scope + '"><span class="cn">' + catIcon(r.c) + esc(r.c) + (r.c === 'Work' ? '<span class="tag">not in total</span>' : '') + pct + '</span><span class="amt">' + fmt(r.v) + '</span>' +
        '<div class="bar' + (cap && r.v > cap ? ' over' : '') + '"><div style="width:' + (cap ? Math.min(100, r.v / cap * 100) : max ? r.v / max * 100 : 0) + '%"></div></div></button>';
    }).join('') + '</div>';
  }
  function expRow(e) {
    var tags = (e.status === 'pending' ? '<span class="tag p">pending</span>' : '') + (e.category === 'Work' ? '<span class="tag">work</span>' : '');
    var sub = [e.status === 'pending' ? (e.category ? cl(e.category) + '?' : 'No category') : cl(e.category), e.place && e.place !== e.merchant ? e.place : '', e.currency !== state.cur ? money(e) : ''].filter(Boolean).join(' · ');
    return '<button class="item" data-act="edit" data-id="' + e.id + '">' + catIcon(e.category, 'big') + '<span class="grow"><span class="nm">' + esc(e.merchant || e.category || 'Expense') + tags + '</span><span class="sb">' + esc(sub) + '</span></span><b>' + fmt(val(e)) + '</b></button>';
  }
  function findExp(id) {
    var all = [].concat(cache.pending || [], cache.month || [], cache.year || []);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function offlineNote() { return state.offline ? '<div class="offline">Offline — showing the last saved data</div>' : ''; }

  function curSwitch() {
    return '<div class="cursw" role="group" aria-label="Currency">' + [['QAR', 'QAR'], ['EUR', '€']].map(function (c) {
      return '<button data-act="cur" data-c="' + c[0] + '" class="' + (state.cur === c[0] ? 'on' : '') + '" aria-pressed="' + (state.cur === c[0]) + '">' + c[1] + '</button>';
    }).join('') + '</div>';
  }

  // pending payments of the same shop go together
  function pendGroups(pend) {
    var by = {}, out = [];
    pend.forEach(function (e) {
      var k = shopKey(e.merchant) || e.id;
      if (!by[k]) { by[k] = { key: k, list: [] }; out.push(by[k]); }
      by[k].list.push(e);
    });
    out.forEach(function (g) {
      var c = g.list[0].category;
      g.category = g.list.every(function (e) { return e.category === c; }) ? c : null;
      g.name = g.list[0].merchant || 'Payment';
    });
    return out.sort(function (a, b) { return (b.list.length > 1 ? b.list.length : 0) - (a.list.length > 1 ? a.list.length : 0); });
  }
  function findGroup(k) { return pendGroups(cache.pending || []).filter(function (g) { return g.key === k; })[0]; }
  function catChip(c, attrs) {
    return '<button class="chip' + (c ? ' guess' : ' none') + '" ' + attrs + '>' + (c ? '<span class="cl"><small>Suggested</small><span class="cn">' + catIcon(c) + esc(c) + '</span></span>' : 'Choose category') + svg(I.down, 14) + '</button>';
  }
  function swipeRow(attrs, c, inner) {
    return '<div class="swipe"><div class="swbg" aria-hidden="true"><span>' + (c ? 'Accept' : 'Choose') + '</span><span>Change</span></div><div class="pend" data-sw ' + attrs + '>' + inner + '</div></div>';
  }
  function pendRow(e) {
    var where = [e.place && e.place !== e.merchant ? e.place : '', e.address].filter(Boolean).join(' · ');
    return swipeRow('data-id="' + e.id + '"', e.category, '<div><div class="nm">' + esc(e.merchant || 'Payment') + '</div><div class="sb">' + esc([shortDate(e.date) + (e.source === 'applepay' ? ', ' + timeOf(e.at) : ''), where].filter(Boolean).join(' · ')) + '</div></div>' +
      '<div class="chips"><button class="chip amt" data-act="edit" data-id="' + e.id + '"><b>' + money(e) + '</b>' + (e.currency !== state.cur ? '<small>' + fmt(val(e)) + ' ' + state.cur + '</small>' : '') + '</button>' +
      catChip(e.category, 'data-act="pick" data-id="' + e.id + '"') +
      '<button class="delbtn' + (state.armDel === e.id ? ' arm' : '') + '" data-act="del" data-id="' + e.id + '" aria-label="Delete">' + svg(I.trash, 20) + '</button>' +
      '<button class="okbtn" data-act="confirm" data-id="' + e.id + '" aria-label="Confirm"' + (e.category ? '' : ' disabled') + '>' + svg(I.check, 20) + '</button></div>');
  }
  function groupRow(g) {
    var open = !!state.open[g.key], k = esc(g.key), n = g.list.length;
    var ds = g.list.map(function (e) { return e.date; }).sort(), span = ds[0] === ds[n - 1] ? shortDate(ds[0]) : shortDate(ds[0]) + ' – ' + shortDate(ds[n - 1]);
    return swipeRow('data-g="' + k + '"', g.category, '<button class="ghead" data-act="gopen" data-g="' + k + '" aria-expanded="' + open + '"><span class="grow"><span class="nm">' + esc(g.name) + '<span class="tag">' + n + ' payments</span></span><span class="sb">' + span + '</span></span><span class="chev' + (open ? ' up' : '') + '">' + svg(I.down, 20) + '</span></button>' +
      '<div class="chips"><span class="chip amt still"><b>' + fmt(sum(g.list)) + ' ' + state.cur + '</b><small>total</small></span>' + catChip(g.category, 'data-act="gpick" data-g="' + k + '"') +
      '<button class="okbtn all" data-act="gok" data-g="' + k + '" aria-label="Confirm all ' + n + '"' + (g.category ? '' : ' disabled') + '>' + svg(I.check, 18) + n + '</button></div>') +
      (open ? '<div class="gbody">' + g.list.map(pendRow).join('') + '</div>' : '');
  }
  function pendingList(pend) {
    var sug = pend.filter(function (e) { return e.category; }).length;
    return (sug > 1 ? '<button class="btn outline slim" data-act="acceptall">' + svg(I.check, 20) + 'Accept ' + sug + ' suggestions</button>' : '') +
      '<div class="card clip">' + pendGroups(pend).map(function (g) { return g.list.length > 1 ? groupRow(g) : pendRow(g.list[0]); }).join('') + '</div>';
  }

  var NOBUDGET = ['Work', 'Rent']; // left out of the budget
  function inBudget(c) { return NOBUDGET.indexOf(c) < 0; }
  // pending payments count too (unless they look like Work or Rent): the money is already gone
  function budgetCard(list) {
    var b = cache.budget; if (!b) return '';
    if (!num(b.amount)) return '<button class="dashed" data-act="budget">' + svg(I.plus, 20) + 'Set a monthly budget</button>';
    var cap = conv(num(b.amount), b.currency), used = list.filter(function (e) { return inBudget(e.category); }), spent = sum(used), left = cap - spent;
    var np = used.filter(function (e) { return e.status === 'pending'; }).length;
    var isCur = state.y === now.getFullYear() && state.m === now.getMonth(), days = new Date(state.y, state.m + 1, 0).getDate() - now.getDate() + 1;
    var line = left < 0 ? '<b class="overtxt">' + fmt0(-left) + ' ' + state.cur + ' over</b>' : '<b>' + fmt0(left) + ' ' + state.cur + ' left</b>' + (isCur ? ' · ' + fmt0(left / days) + ' per day for ' + days + (days === 1 ? ' day' : ' days') : '');
    return '<button class="card budget" data-act="budget"><span class="between"><span class="muted small">Budget · ' + MONTHS[state.m] + '</span><span class="muted small">' + Math.round(spent / cap * 100) + '%</span></span>' +
      '<span class="bnum"><b>' + fmt0(spent) + '</b> of ' + fmt0(cap) + ' ' + state.cur + '</span><span class="bar big' + (left < 0 ? ' over' : '') + '"><div style="width:' + Math.min(100, spent / cap * 100) + '%"></div></span>' +
      '<span class="bline">' + line + '</span><span class="muted small">Work and Rent not included' + (np ? ' · counts ' + np + ' pending' : '') + '</span></button>';
  }

  // ---------- screens ----------
  var screens = {}, route = '/period';

  screens['/period'] = function () {
    var pend = cache.pending, list = cache.monthKey === state.y + '-' + state.m ? cache.month : null;
    var h = '<div class="screen tabbed"><div class="between"><h1 class="grow">Expenses</h1>' + curSwitch() + '<button class="iconbtn" data-act="reload" aria-label="Refresh">' + svg(I.refresh) + '</button></div>' + monthBar() + offlineNote();
    if (list) h += budgetCard(list);
    h += '<div class="sec">Pending classification' + (pend && pend.length ? '<span class="count">' + pend.length + '</span>' : '') + '</div>';
    if (!pend) h += '<div class="card"><div class="empty">Loading…</div></div>';
    else if (!pend.length) h += '<div class="card"><div class="empty">All classified ✓</div></div>';
    else h += pendingList(pend);
    h += '<button class="dashed" data-act="add">' + svg(I.plus, 20) + 'Add extra</button>';
    if (!list) { h += '<div class="card"><div class="empty">Loading…</div></div></div>'; return h; }
    var pers = sum(list.filter(personal)), work = sum(list.filter(function (e) { return e.status === 'done' && e.category === 'Work'; }));
    var np = list.filter(function (e) { return e.status === 'pending'; }).length;
    h += '<div class="card totcard"><div class="muted small">Total · personal</div><div class="big">' + fmt(pers) + '<span class="cur">' + state.cur + '</span></div>' +
      (work || np ? '<div class="muted small">' + [work ? 'Work ' + fmt(work) + ' ' + state.cur + ' (not included)' : '', np ? np + ' pending not counted yet' : ''].filter(Boolean).join(' · ') + '</div>' : '') + '</div>';
    h += '<div class="sec">Total by category</div>' + catList(list, 'month');
    return h + '</div>';
  };

  screens['/month'] = function () {
    var list = cache.monthKey === state.y + '-' + state.m ? cache.month : null;
    var h = '<div class="screen tabbed"><div class="between"><h1>Monthly view</h1>' + curSwitch() + '</div>' + monthBar() + offlineNote();
    if (!list) return h + '<div class="card"><div class="empty">Loading…</div></div></div>';
    var days = {}, pendDays = {};
    list.forEach(function (e) { if (personal(e)) days[e.date] = (days[e.date] || 0) + val(e); if (e.status === 'pending') pendDays[e.date] = 1; });
    var pers = sum(list.filter(personal)), first = new Date(state.y, state.m, 1), nd = new Date(state.y, state.m + 1, 0).getDate();
    var isCur = state.y === now.getFullYear() && state.m === now.getMonth(), elapsed = isCur ? now.getDate() : nd;
    var maxDay = Object.keys(days).reduce(function (a, d) { return days[d] > (days[a] || 0) ? d : a; }, '');
    h += '<div class="stats3"><div class="card stat"><div class="muted small">Total</div><div class="v">' + fmt0(pers) + '</div></div>' +
      '<div class="card stat"><div class="muted small">Per day</div><div class="v">' + fmt0(elapsed ? pers / elapsed : 0) + '</div></div>' +
      '<div class="card stat"><div class="muted small">Top day</div><div class="v">' + (maxDay ? parseISO(maxDay).getDate() + ' · ' + compact(days[maxDay]) : '–') + '</div></div></div>';
    h += '<div class="card" style="padding:12px 10px"><div class="cal">' + DOW.map(function (d) { return '<div class="dow">' + d + '</div>'; }).join('');
    var lead = (first.getDay() + 6) % 7;
    for (var i = 0; i < lead; i++) h += '<div class="cell out"></div>';
    var td = today();
    for (var d = 1; d <= nd; d++) {
      var ds = iso(new Date(state.y, state.m, d)), v = days[ds] || 0;
      h += '<button class="cell' + (v ? ' has ' + (v >= conv(300, 'QAR') ? 'l3' : v >= conv(100, 'QAR') ? 'l2' : 'l1') : ' zero') + (ds === td ? ' today' : '') + (ds === state.selDay ? ' sel' : '') + '" data-act="day" data-d="' + ds + '"><span class="d">' + d + '</span>' +
        (v ? '<span class="k">' + compact(v) + '</span>' : '') + (pendDays[ds] ? '<span class="p"></span>' : '') + '</button>';
    }
    h += '</div></div>';
    var keys = Object.keys(days).sort().reverse();
    h += '<div class="sec">Day by day · ' + state.cur + '</div>';
    h += keys.length ? '<div class="card clip">' + keys.map(function (k) {
      return '<button class="drow" data-act="day" data-d="' + k + '"><span>' + shortDate(k) + '</span><b>' + fmt(days[k]) + '</b></button>';
    }).join('') + '</div>' : '<div class="card"><div class="empty">No personal expenses this month.</div></div>';
    h += '<div class="muted small" style="text-align:center">Personal only: Work and pending are not counted. A dot marks days with pending payments.</div>';
    return h + '</div>';
  };

  screens['/year'] = function () {
    var list = cache.yearKey === String(state.year) ? cache.year : null;
    var h = '<div class="screen tabbed"><div class="between"><h1>Yearly view</h1>' + curSwitch() + '</div><div class="monthbar"><button class="iconbtn" data-act="yprev" aria-label="Previous year">' + svg(I.left) + '</button><div class="t">' + state.year + '</div><button class="iconbtn" data-act="ynext" aria-label="Next year">' + svg(I.right) + '</button></div>' + offlineNote();
    if (!list) return h + '<div class="card"><div class="empty">Loading…</div></div></div>';
    var mt = []; for (var i = 0; i < 12; i++) mt.push(0);
    list.forEach(function (e) { if (personal(e)) mt[parseISO(e.date).getMonth()] += val(e); });
    var tot = mt.reduce(function (a, b) { return a + b; }, 0), max = Math.max.apply(null, mt);
    var months = state.year < now.getFullYear() ? 12 : state.year > now.getFullYear() ? 0 : now.getMonth() + 1;
    h += '<div class="stats3"><div class="card stat"><div class="muted small">Total</div><div class="v">' + fmt0(tot) + '</div></div>' +
      '<div class="card stat"><div class="muted small">Per month</div><div class="v">' + fmt0(months ? tot / months : 0) + '</div></div>' +
      '<div class="card stat"><div class="muted small">Per day</div><div class="v">' + fmt0(months ? tot / Math.max(1, dayOfYear(months)) : 0) + '</div></div></div>';
    h += '<div class="months">' + mt.map(function (v, m) {
      var cur = state.year === now.getFullYear() && m === now.getMonth(), fut = state.year > now.getFullYear() || (state.year === now.getFullYear() && m > now.getMonth());
      return '<button class="mcard' + (cur ? ' cur' : '') + (fut ? ' future' : '') + '" data-act="gomonth" data-m="' + m + '"><span class="mn">' + MONTHS[m] + '</span><span class="mv">' + (v ? fmt0(v) : '–') + '</span><div class="bar"><div style="width:' + (max ? v / max * 100 : 0) + '%"></div></div></button>';
    }).join('') + '</div>';
    h += '<div class="sec">By category · ' + state.year + '</div>' + catList(list, 'year');
    return h + '</div>';
  };
  function dayOfYear(months) {
    if (state.year < now.getFullYear()) return ((state.year % 4 === 0 && state.year % 100 !== 0) || state.year % 400 === 0) ? 366 : 365;
    var s = new Date(state.year, 0, 1); return Math.floor((now - s) / 864e5) + 1;
  }

  screens['/settings'] = function () {
    var b = cache.budget;
    var h = '<div class="screen tabbed"><h1>Settings</h1>';
    h += '<div class="card clip"><div class="copyrow"><div class="grow"><div>Monthly budget</div><div class="muted small">' + (b ? (num(b.amount) ? fmt0(b.amount) + ' ' + esc(b.currency) + ', Work and Rent not included' : 'Not set') : 'Loading…') + '</div></div><button class="chip" data-act="budget"' + (b ? '' : ' disabled') + '>Change</button></div></div>';
    h += '<div class="card clip"><div class="copyrow"><div class="grow"><div>Private key</div><div class="v">' + (token ? esc(token.slice(0, 6) + '…' + token.slice(-4)) : 'Not set') + '</div></div>' +
      '<button class="chip" data-act="showkey">Change</button></div>' +
      (state.editKey ? '<div class="copyrow"><input class="input" data-newkey placeholder="Paste the new key"><button class="chip" data-act="setkey">Save</button></div>' : '') + '</div>';
    h += '<div class="muted small" style="text-align:center">Expenses ' + VERSION + '</div>';
    return h + '</div>';
  };

  function setupScreen() {
    return '<div class="screen"><h1>Expenses</h1><p class="muted">Open the setup link once, or paste your private key here.</p>' +
      '<input class="input" data-newkey placeholder="Private key"><button class="btn" data-act="setkey">Continue</button></div>';
  }

  // ---------- sheets ----------
  function catPills(sel) {
    return '<div class="pills">' + CATS.map(function (c) { return '<button class="pill' + (c === sel ? ' on' : '') + '" data-c="' + esc(c) + '">' + catIcon(c) + esc(c) + '</button>'; }).join('') + '</div>';
  }
  function wirePills(el, onPick) {
    el.querySelectorAll('.pills .pill').forEach(function (b) {
      b.onclick = function () { el.querySelectorAll('.pills .pill').forEach(function (x) { x.classList.toggle('on', x === b); }); onPick(b.dataset.c); };
    });
  }
  function curSelect(sel, attr) {
    return '<select class="sel" ' + attr + '>' + CURS.map(function (c) { return '<option' + (c === sel ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select>';
  }
  function placeBox(e) {
    if (!e.place && !e.address && e.lat == null) return '';
    var q = e.lat != null ? 'https://maps.apple.com/?ll=' + e.lat + ',' + e.lng + '&q=' + encodeURIComponent(e.place || e.merchant || 'Payment') : 'https://maps.apple.com/?q=' + encodeURIComponent([e.place, e.address].filter(Boolean).join(', '));
    return '<div class="place">' + svg(I.pin, 18) + '<div class="grow">' + esc([e.place, e.address].filter(Boolean).join(' · ') || 'Location saved') +
      '<br><a href="' + esc(q) + '" target="_blank" rel="noopener">Open in Maps</a>' + (e.card ? ' · <span class="muted">' + esc(e.card) + '</span>' : '') + '</div></div>';
  }

  // one-tap category, then OK
  function pickSheet(e) {
    var sel = e.category;
    modal('<h2>' + esc(e.merchant || 'Payment') + '</h2><div class="muted">' + money(e) + (e.currency !== state.cur ? ' · ' + fmt(val(e)) + ' ' + state.cur + '' : '') + '</div>' + catPills(sel) +
      '<button class="btn" data-ok' + (sel ? '' : ' disabled') + '>OK</button><button class="btn ghost" data-split>Split or change amount</button>', function (el) {
        var ok = el.querySelector('[data-ok]');
        wirePills(el, function (c) { sel = c; ok.disabled = false; });
        ok.onclick = function () { ok.disabled = true; saveParts(e, e.date, e.merchant, e.currency, [{ category: sel, amount: num(e.amount) }]); };
        el.querySelector('[data-split]').onclick = function () { editSheet(Object.assign({}, e, { category: sel }), true); };
      });
  }

  function classifyMany(ids, c, btn) {
    if (btn) btn.disabled = true;
    rpc('classify_many', { p_ids: ids, p_category: c || null }).then(function (j) { closeModal(); toast(j.count + ' classified' + (c ? ' · ' + c : '')); refresh(); },
      function (e) { fail(e); if (btn) btn.disabled = false; });
  }
  function groupIds(g) { return g.list.map(function (e) { return e.id; }); }
  function groupSheet(g) {
    var sel = g.category, n = g.list.length;
    modal('<h2>' + esc(g.name) + '</h2><div class="muted">' + n + ' payments · ' + fmt(sum(g.list)) + ' ' + state.cur + '</div>' + catPills(sel) +
      '<button class="btn" data-ok' + (sel ? '' : ' disabled') + '>Classify ' + n + '</button>', function (el) {
        var ok = el.querySelector('[data-ok]');
        wirePills(el, function (c) { sel = c; ok.disabled = false; });
        ok.onclick = function () { classifyMany(groupIds(g), sel, ok); };
      });
  }
  function acceptSheet() {
    var list = (cache.pending || []).filter(function (e) { return e.category; }), by = {};
    list.forEach(function (e) { (by[e.category] = by[e.category] || []).push(e); });
    modal('<div class="between"><h2>Accept suggestions</h2><button class="xbtn" data-close-btn aria-label="Close">' + svg(I.x, 20) + '</button></div><div class="card clip">' +
      Object.keys(by).sort(function (a, b) { return by[b].length - by[a].length; }).map(function (c) {
        var shops = by[c].map(function (e) { return e.merchant || 'Payment'; }).filter(function (m, i, a) { return a.indexOf(m) === i; });
        return '<div class="sugrow">' + catIcon(c, 'big') + '<div class="grow"><div>' + esc(c) + '<span class="tag">' + by[c].length + '</span></div><div class="muted small">' + esc(shops.join(', ')) + '</div></div><b>' + fmt(sum(by[c])) + '</b></div>';
      }).join('') + '</div><button class="btn" data-ok>Classify ' + list.length + '</button>', function (el) {
        var ok = el.querySelector('[data-ok]'); ok.onclick = function () { classifyMany(list.map(function (e) { return e.id; }), null, ok); };
      });
  }
  function budgetSheet() {
    var b = cache.budget; if (!b) return;
    var lim = b.limits || {};
    modal('<div class="between"><h2>Monthly budget</h2><button class="xbtn" data-close-btn aria-label="Close">' + svg(I.x, 20) + '</button></div>' +
      '<div class="field"><label>Budget for the month, without Work and Rent</label><div class="amtrow"><input class="input" data-amt inputmode="decimal" value="' + (num(b.amount) || '') + '" placeholder="0">' + curSelect(b.currency, 'data-cur') + '</div></div>' +
      '<div class="field"><label>Limit per category · optional, same currency</label><div class="card clip">' + CATS.filter(inBudget).map(function (c, i) {
        return '<div class="numrow"><label for="lim' + i + '">' + catIcon(c) + esc(c) + '</label><input id="lim' + i + '" data-lim="' + esc(c) + '" inputmode="decimal" placeholder="No limit" value="' + (num(lim[c]) || '') + '"></div>';
      }).join('') + '</div></div><button class="btn" data-ok>Save</button>', function (el) {
        var ok = el.querySelector('[data-ok]');
        ok.onclick = function () {
          var l = {}; el.querySelectorAll('[data-lim]').forEach(function (i) { if (num(i.value) > 0) l[i.dataset.lim] = num(i.value); });
          ok.disabled = true;
          rpc('set_budget', { p_amount: Math.max(0, num(el.querySelector('[data-amt]').value)), p_currency: el.querySelector('[data-cur]').value, p_limits: l }, 'budget')
            .then(function (j) { cache.budget = j; closeModal(); toast('Budget saved'); render(); }, function (e) { fail(e); ok.disabled = false; });
        };
      });
  }

  // full editor: amount, date, merchant, split with automatic rest
  function editSheet(e, startSplit) {
    var total = num(e.amount), cur = e.currency, cat = e.category || '';
    var parts = startSplit ? [{ c: cat, a: '' }, { c: '' }] : null; // last part is always the rest
    var confirmDel = false;
    function restVal() { if (!parts) return 0; var s = 0; for (var i = 0; i < parts.length - 1; i++) s += num(parts[i].a); return r2(total - s); }
    function draw() {
      var h = '<div class="between"><h2>' + (e.status === 'pending' ? 'Classify payment' : 'Edit expense') + '</h2><button class="xbtn" data-close-btn aria-label="Close">' + svg(I.x, 20) + '</button></div>' + placeBox(e) +
        '<div class="field"><label>Shop / note</label><input class="input" data-mer value="' + esc(e.merchant || '') + '" placeholder="Optional"></div>' +
        '<div class="field"><label>Date</label><input class="input" type="date" data-date value="' + esc(e.date) + '"></div>' +
        '<div class="field"><label>Amount</label><div class="amtrow"><input class="input" data-total inputmode="decimal" value="' + (total || '') + '">' + curSelect(cur, 'data-cur') + '</div>' +
        (cur !== state.cur ? '<div class="muted small">≈ ' + fmt(conv(total, cur)) + ' ' + state.cur + '</div>' : '') + '</div>';
      if (!parts) {
        h += '<div class="field"><label>Category</label>' + catPills(cat) + '</div><button class="linkbtn" data-split>' + svg(I.plus, 18) + 'Split into categories</button>';
      } else {
        var rest = restVal();
        h += '<div class="field"><label>Split · the last line is calculated for you</label>' + parts.map(function (p, i) {
          var last = i === parts.length - 1;
          return '<div class="part"><select class="sel" data-pc="' + i + '"><option value="">Category…</option>' + CATS.map(function (c) { return '<option value="' + esc(c) + '"' + (c === p.c ? ' selected' : '') + '>' + esc(cl(c)) + '</option>'; }).join('') + '</select>' +
            (last ? '<div class="rest' + (rest <= 0 ? ' bad' : '') + '" data-rest>' + fmt(rest) + '<small>rest</small></div>' : '<input class="amtin" data-pa="' + i + '" inputmode="decimal" placeholder="0.00" value="' + esc(p.a) + '">') +
            (parts.length > 2 ? '<button class="xbtn" data-rm="' + i + '" aria-label="Remove">' + svg(I.x, 18) + '</button>' : '') + '</div>';
        }).join('') + '</div><button class="linkbtn" data-addpart>' + svg(I.plus, 18) + 'Add another category</button>';
      }
      h += '<div class="err" data-err></div><button class="btn" data-save>OK</button>' +
        '<button class="btn danger" data-del>' + (confirmDel ? 'Tap again to delete' : 'Delete') + '</button>';
      return h;
    }
    modal('', function () { });
    var sheet = document.querySelector('#modal-root .sheet');
    function render(focusSel) {
      sheet.innerHTML = draw();
      var q = function (s) { return sheet.querySelector(s); };
      q('[data-total]').oninput = function () { total = num(this.value); updRest(); };
      q('[data-cur]').onchange = function () { cur = this.value; keep(); render(); };
      if (!parts) {
        wirePills(sheet, function (c) { cat = c; });
        q('[data-split]').onclick = function () { keep(); parts = [{ c: cat, a: '' }, { c: '' }]; render('[data-pa="0"]'); };
      } else {
        sheet.querySelectorAll('[data-pc]').forEach(function (s) { s.onchange = function () { parts[+s.dataset.pc].c = s.value; }; });
        sheet.querySelectorAll('[data-pa]').forEach(function (inp) { inp.oninput = function () { parts[+inp.dataset.pa].a = inp.value; updRest(); }; });
        sheet.querySelectorAll('[data-rm]').forEach(function (b) { b.onclick = function () { keep(); parts.splice(+b.dataset.rm, 1); render(); }; });
        q('[data-addpart]').onclick = function () { keep(); parts.splice(parts.length - 1, 0, { c: '', a: '' }); render('[data-pa="' + (parts.length - 2) + '"]'); };
      }
      q('[data-save]').onclick = save;
      q('[data-del]').onclick = function () {
        if (!confirmDel) { confirmDel = true; keep(); render(); return; }
        rpc('delete_expense', { p_id: e.id }).then(function () { closeModal(); toast('Deleted'); refresh(); }, fail);
      };
      if (focusSel) { var f = q(focusSel); if (f) setTimeout(function () { f.focus(); }, 60); }
    }
    function keep() {
      var m = sheet.querySelector('[data-mer]'), d = sheet.querySelector('[data-date]');
      if (m) e = Object.assign({}, e, { merchant: m.value, date: d.value || e.date });
    }
    function updRest() {
      var r = sheet.querySelector('[data-rest]'); if (!r) return;
      var v = restVal(); r.innerHTML = fmt(v) + '<small>rest</small>'; r.classList.toggle('bad', v <= 0);
    }
    function save() {
      keep();
      var err = sheet.querySelector('[data-err]'), out;
      if (!(total > 0)) { err.textContent = 'Enter the amount.'; return; }
      if (!parts) {
        if (!cat) { err.textContent = 'Choose a category.'; return; }
        out = [{ category: cat, amount: r2(total) }];
      } else {
        var rest = restVal();
        out = parts.map(function (p, i) { return { category: p.c, amount: i === parts.length - 1 ? rest : r2(num(p.a)) }; });
        if (out.some(function (p) { return !p.category; })) { err.textContent = 'Choose a category for every line.'; return; }
        if (out.some(function (p) { return !(p.amount > 0); })) { err.textContent = rest <= 0 ? 'The parts add up to more than the total.' : 'Every line needs an amount.'; return; }
      }
      sheet.querySelector('[data-save]').disabled = true;
      saveParts(e, e.date, e.merchant, cur, out);
    }
    render(startSplit ? '[data-pa="0"]' : null);
  }

  function saveParts(e, date, merchant, cur, parts) {
    rpc('save_expense', { p_id: e.id, p_date: date, p_merchant: merchant || null, p_currency: cur, p_parts: parts })
      .then(function () { closeModal(); toast(parts.length > 1 ? 'Split into ' + parts.length : 'Saved · ' + cl(parts[0].category)); refresh(); },
        function (err) { fail(err); var b = document.querySelector('#modal-root [data-save], #modal-root [data-ok]'); if (b) b.disabled = false; });
  }

  function addSheet() {
    var isCur = state.y === now.getFullYear() && state.m === now.getMonth();
    var d0 = isCur ? today() : iso(new Date(state.y, state.m, 1)), cat = '';
    modal('<div class="between"><h2>Add extra</h2><button class="xbtn" data-close-btn aria-label="Close">' + svg(I.x, 20) + '</button></div>' +
      '<div class="field"><label>Date</label><input class="input" type="date" data-date value="' + d0 + '"></div>' +
      '<div class="field"><label>Category</label>' + catPills('') + '</div>' +
      '<div class="field"><label>Amount</label><div class="amtrow"><input class="input" data-amt inputmode="decimal" placeholder="0.00">' + curSelect(state.cur, 'data-cur') + '</div></div>' +
      '<div class="field"><label>Note</label><input class="input" data-note placeholder="Optional, e.g. Rent December"></div>' +
      '<div class="err" data-err></div><button class="btn" data-ok>Save</button>', function (el) {
        wirePills(el, function (c) { cat = c; });
        el.querySelector('[data-ok]').onclick = function () {
          var a = num(el.querySelector('[data-amt]').value), err = el.querySelector('[data-err]');
          if (!cat) { err.textContent = 'Choose a category.'; return; }
          if (!(a > 0)) { err.textContent = 'Enter the amount.'; return; }
          this.disabled = true;
          rpc('add_manual', { p_date: el.querySelector('[data-date]').value || d0, p_category: cat, p_amount: a, p_currency: el.querySelector('[data-cur]').value, p_note: el.querySelector('[data-note]').value || null })
            .then(function () { closeModal(); toast('Added · ' + cl(cat)); refresh(); }, function (er) { fail(er); el.querySelector('[data-ok]').disabled = false; });
        };
      });
  }

  function listSheet(title, sub, list) {
    modal('<div class="between"><h2>' + esc(title) + '</h2><button class="xbtn" data-close-btn aria-label="Close">' + svg(I.x, 20) + '</button></div>' +
      '<div class="muted">' + sub + '</div>' +
      (list.length ? '<div class="card clip">' + list.map(expRow).join('') + '</div>' : '<div class="card"><div class="empty">No expenses.</div></div>'), function (el) {
        el.querySelectorAll('[data-act="edit"]').forEach(function (b) { b.onclick = function () { var x = findExp(b.dataset.id); if (x) editSheet(x); }; });
      });
  }
  function daySheet(ds) {
    var list = (cache.month || []).filter(function (e) { return e.date === ds; });
    var pers = sum(list.filter(personal)), work = sum(list.filter(function (e) { return e.status === 'done' && e.category === 'Work'; }));
    listSheet(longDate(ds), '<b style="color:var(--ink)">' + fmt(pers) + ' ' + state.cur + '</b> personal' + (work ? ' · Work ' + fmt(work) : ''), list.slice().reverse());
  }

  // ---------- actions ----------
  var actions = {
    mprev: function () { state.m--; if (state.m < 0) { state.m = 11; state.y--; } state.selDay = null; refresh(); },
    mnext: function () { state.m++; if (state.m > 11) { state.m = 0; state.y++; } state.selDay = null; refresh(); },
    yprev: function () { state.year--; refresh(); },
    ynext: function () { state.year++; refresh(); },
    gomonth: function (b) { state.y = state.year; state.m = +b.dataset.m; location.hash = '#/month'; },
    reload: function () { refresh(); toast('Updated'); },
    add: addSheet,
    cur: function (b) { state.cur = b.dataset.c; store.set('cur', state.cur); render(); },
    budget: budgetSheet,
    acceptall: acceptSheet,
    gopen: function (b) { state.open[b.dataset.g] = !state.open[b.dataset.g]; render(); },
    gpick: function (b) { var g = findGroup(b.dataset.g); if (g) groupSheet(g); },
    gok: function (b) { var g = findGroup(b.dataset.g); if (g && g.category) classifyMany(groupIds(g), g.category, b); },
    pick: function (b) { var e = findExp(b.dataset.id); if (e) pickSheet(e); },
    edit: function (b) { var e = findExp(b.dataset.id); if (e) editSheet(e); },
    confirm: function (b) { var e = findExp(b.dataset.id); if (e && e.category) { b.disabled = true; saveParts(e, e.date, e.merchant, e.currency, [{ category: e.category, amount: num(e.amount) }]); } },
    del: function (b) {
      var id = b.dataset.id;
      if (state.armDel !== id) {
        state.armDel = id; render(); toast('Tap again to delete');
        clearTimeout(actions._delT); actions._delT = setTimeout(function () { if (state.armDel === id) { state.armDel = null; render(); } }, 3000);
        return;
      }
      state.armDel = null; b.disabled = true;
      rpc('delete_expense', { p_id: id }).then(function () { toast('Deleted'); refresh(); }, function (e) { fail(e); render(); });
    },
    day: function (b) { state.selDay = b.dataset.d; render(); daySheet(b.dataset.d); },
    cat: function (b) {
      var src = b.dataset.scope === 'year' ? cache.year : cache.month, c = b.dataset.c;
      var list = (src || []).filter(function (e) { return e.status === 'done' && (e.category || 'Other') === c; }).sort(function (a, z) { return a.date < z.date ? 1 : -1; });
      listSheet(cl(c), '<b style="color:var(--ink)">' + fmt(sum(list)) + ' ' + state.cur + '</b> · ' + (b.dataset.scope === 'year' ? state.year : MONTHS[state.m] + ' ' + state.y), list);
    },
    showkey: function () { state.editKey = !state.editKey; render(); },
    copy: function (b) { (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.v) : Promise.reject()).then(function () { toast('Copied'); }, function () { toast('Could not copy'); }); },
    setkey: function () {
      var v = (document.querySelector('[data-newkey]').value || '').trim();
      if (!v) return;
      var old = token; token = v;
      rpc('verify', {}).then(function () { store.set('token', v); toast('Key saved'); location.hash = '#/period'; refresh(); },
        function (e) { token = old; fail(e); });
    }
  };

  // ---------- render / routing ----------
  function tabs() {
    var t = [['/period', 'Period', I.period], ['/month', 'Month', I.month], ['/year', 'Year', I.year], ['/settings', 'Settings', I.settings]];
    return '<nav class="tabs">' + t.map(function (x) { return '<a href="#' + x[0] + '" class="' + (route === x[0] ? 'on' : '') + '">' + svg(x[2], 24) + x[1] + '</a>'; }).join('') + '</nav>';
  }
  function render() {
    var app = document.getElementById('app'), y = window.scrollY;
    if (!token) { app.innerHTML = setupScreen(); return; }
    app.innerHTML = (screens[route] || screens['/period'])() + tabs();
    window.scrollTo(0, y);
  }
  function refresh() {
    render();
    if (!token) return;
    var jobs = [];
    if (route === '/period') jobs.push(loadPending(), loadMonth(state.y, state.m), loadBudget());
    else if (route === '/month') jobs.push(loadMonth(state.y, state.m));
    else if (route === '/year') jobs.push(loadYear(state.year));
    else if (route === '/settings') jobs.push(loadBudget());
    if (jobs.length) Promise.all(jobs).then(render, function (e) { fail(e); render(); });
  }
  function onRoute() {
    var r = (location.hash.replace(/^#/, '').split('?')[0]) || '/period';
    if (!screens[r]) r = '/period';
    var changed = r !== route; route = r;
    if (changed) { window.scrollTo(0, 0); closeModal(); }
    refresh();
  }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-act]');
    if (!b || b.closest('#modal-root')) return;
    var f = actions[b.dataset.act];
    if (f) { ev.preventDefault(); f(b); }
  });

  // swipe a pending row: right accepts the suggestion, left changes the category
  var sw = null;
  document.addEventListener('touchstart', function (ev) {
    var el = ev.target.closest('[data-sw]'); sw = null;
    if (el && ev.touches.length === 1) sw = { el: el, x: ev.touches[0].clientX, y: ev.touches[0].clientY, dx: 0, on: false };
  }, { passive: true });
  document.addEventListener('touchmove', function (ev) {
    if (!sw) return;
    var dx = ev.touches[0].clientX - sw.x, dy = ev.touches[0].clientY - sw.y;
    if (!sw.on) {
      if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { sw = null; return; }
      if (Math.abs(dx) < 12) return;
      sw.on = true; sw.el.classList.add('moving');
    }
    ev.preventDefault();
    sw.dx = Math.max(-130, Math.min(130, dx)); sw.el.style.transform = 'translateX(' + sw.dx + 'px)';
    sw.el.parentNode.className = 'swipe ' + (sw.dx > 0 ? 'r' : 'l') + (Math.abs(sw.dx) > 80 ? ' go' : '');
  }, { passive: false });
  function swipeEnd(ev) {
    var s = sw; sw = null; if (!s || !s.on) return;
    s.el.classList.remove('moving'); s.el.style.transform = '';
    if (ev.type === 'touchcancel' || Math.abs(s.dx) <= 80) return;
    if (s.el.dataset.g) { var g = findGroup(s.el.dataset.g); if (g) { if (s.dx > 0 && g.category) classifyMany(groupIds(g), g.category); else groupSheet(g); } return; }
    var e = findExp(s.el.dataset.id); if (!e) return;
    if (s.dx > 0 && e.category) classifyMany([e.id], null); else pickSheet(e);
  }
  document.addEventListener('touchend', swipeEnd); document.addEventListener('touchcancel', swipeEnd);

  window.addEventListener('hashchange', onRoute);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { now = new Date(); refresh(); } });

  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () { });
  onRoute();
})();
