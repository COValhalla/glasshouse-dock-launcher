/*
 * dock-data.js - the dock's settings and the TV's app list, shared by
 * index.html (the dock) and settings.html (on the TV in a frame, or on a phone).
 *
 * Settings are one JSON value, kept by Glasshouse under the key "dock"
 * (Glasshouse.storage, which survives a power-on; localStorage may not).
 * Where window.Glasshouse is there (the dock page, or settings in its frame),
 * its calls are used. A phone opening settings.html on its own has no kit, so
 * it uses the two routes the kit itself calls: /api/home/store and
 * /api/home/catalogue. Those are Glasshouse's, not part of its promised API.
 *
 * ES5 only.
 */
(function () {
  'use strict';
  var KEY = 'dock';

  var DEFAULTS = {
    look: 'gallery',          // the Look last chosen (LOOKS below); the settings it sets can still be changed one by one
    apps: [],                 // "app:<id>" or "dev:<id>", up to 8; empty = the first six apps
    row2: ['dock:settings', 'dock:allapps'],   // LG Home left the Down row in 1.2: a long press of Home opens it
    allApps: { order: 'az' },  // az | glasshouse: as arranged on Glasshouse's Home tab
    style: 'tiles',           // tiles | glass | liquid | clear
    tileColors: {},           // entry -> "#rrggbb" (tiles style)
    icons: {},                // entry -> "/path" on the TV or an https:// address
    size: 'medium',           // small | medium | large
    bar: false,               // frosted bar behind the dock
    labels: 'focus',          // true | 'focus' | false
    accent: '#ffffff',
    position: 'bottom',       // bottom | middle
    wallpaper: { type: 'gallery', collection: 'paintings', value: 'rotate', every: 30, caption: true },  // gallery | glasshouse | color | gradient; collection: COLLECTIONS below
    dim: 0.15,
    clock: { show: true, position: 'top-right', format: '24', seconds: false, date: true, size: 'medium' },
    weather: { show: false, place: '', lat: null, lon: null, units: 'c' },
    greeting: false,
    hint: true,
    quiet: { on: false, after: 5, shift: true, art: false }   // hide the dock and dim after a pause; shift: move the clock a little (OLED); art: keep the picture bright
  };

  /*
   * The gallery's collections. gallery/gallery.json lists every picture, each
   * with the id of its collection; one saved before 1.4 has none and is a painting.
   */
  var COLLECTIONS = [
    { id: 'paintings', name: 'Paintings', blurb: 'Old masters from Giotto to van Gogh, and a few cats.' },
    { id: 'space', name: 'Space', blurb: 'NASA’s photographs: the Moon landings, the planets and the Sun.' },
    { id: 'parks', name: 'National parks', blurb: 'Posters the WPA made for America’s national parks in the 1930s.' },
    { id: 'hiroshige', name: 'Hiroshige', blurb: 'Hiroshige’s woodblock prints of the Tōkaidō road, of Edo and of Lake Biwa.' },
    { id: 'botanical', name: 'Botanical', blurb: 'Flower plates: Redouté’s roses and lilies, and others of their time.' }
  ];
  var COLLECTION_IDS = COLLECTIONS.map(function (c) { return c.id; });
  function collectionOf(id) { for (var i = 0; i < COLLECTIONS.length; i++) if (COLLECTIONS[i].id === id) return COLLECTIONS[i]; return COLLECTIONS[0]; }
  /* the pictures of one collection, in gallery.json's order */
  function pictures(list, id) {
    return (list || []).filter(function (p) { return (p.collection || 'paintings') === id; });
  }

  /*
   * Looks: ready-made designs, each a set of the settings that decide how the
   * Home screen looks. Choosing one sets those and nothing else: the apps in
   * the dock, their colours and icons, the clock's 12/24 hours, whether it
   * shows, and the weather stay as they are. Gallery is the defaults.
   * Each names a collection, which a Look with another background keeps for
   * when the background is changed to pictures.
   */
  var LOOKS = [
    { id: 'gallery', name: 'Gallery',
      blurb: 'A painting, a new one every half hour, with a row of colour tiles along the bottom and the clock in the corner.',
      set: { style: 'tiles', size: 'medium', position: 'bottom', bar: false, labels: 'focus', accent: '#ffffff', hint: true,
        wallpaper: { type: 'gallery', collection: 'paintings', value: 'rotate', every: 30, caption: true }, dim: 0.15,
        clock: { position: 'top-right', size: 'medium', seconds: false, date: true }, greeting: false,
        quiet: { on: false, after: 5, shift: true, art: false } } },
    { id: 'frame', name: 'Frame',
      blurb: 'The TV as a picture frame, hung with Hiroshige’s prints. Small glass icons, a small clock, and after a minute the dock steps aside and leaves the print, bright and titled, until you press a button.',
      set: { style: 'glass', size: 'small', position: 'bottom', bar: false, labels: 'focus', accent: '#ffffff', hint: false,
        wallpaper: { type: 'gallery', collection: 'hiroshige', value: 'rotate', every: 60, caption: true }, dim: 0,
        clock: { position: 'top-right', size: 'small', seconds: false, date: false }, greeting: false,
        quiet: { on: true, after: 1, shift: true, art: true } } },
    { id: 'clock', name: 'Clock',
      blurb: 'A big clock and the date in the middle of NASA’s photographs of space, darkened, with a greeting and plain icons below. Calm at night, and quiet mode dims it further for OLED screens.',
      set: { style: 'clear', size: 'small', position: 'bottom', bar: false, labels: 'focus', accent: '#ffffff', hint: false,
        wallpaper: { type: 'gallery', collection: 'space', value: 'rotate', every: 60, caption: false }, dim: 0.45,
        clock: { position: 'center', size: 'huge', seconds: false, date: true }, greeting: true,
        quiet: { on: true, after: 5, shift: true, art: false } } },
    { id: 'glass', name: 'Glass',
      blurb: 'Floating, monochrome icons in the middle of the screen over Glasshouse’s background for the time of day, with the clock above.',
      set: { style: 'liquid', size: 'medium', position: 'middle', bar: false, labels: 'focus', accent: '#ffffff', hint: true,
        wallpaper: { type: 'glasshouse', collection: 'botanical', value: '', every: 30, caption: false }, dim: 0.2,
        clock: { position: 'top-center', size: 'large', seconds: false, date: true }, greeting: false,
        quiet: { on: false, after: 5, shift: true, art: false } } },
    { id: 'big', name: 'Big & simple',
      blurb: 'Large colour tiles with their names always shown, on a plain navy background with a large clock. Easy for guests and from across the room.',
      set: { style: 'tiles', size: 'large', position: 'bottom', bar: false, labels: true, accent: '#ffd54a', hint: true,
        wallpaper: { type: 'color', collection: 'parks', value: '#14213d', every: 30, caption: false }, dim: 0,
        clock: { position: 'top-right', size: 'large', seconds: false, date: true }, greeting: true,
        quiet: { on: false, after: 5, shift: true, art: false } } }
  ];
  var LOOK_IDS = LOOKS.map(function (l) { return l.id; });

  /* The Looks as 1.3 had them. Settings saved before REV that still match
     their Look as it came are moved to the Look as it is now; changed ones
     are kept, and show as Yours. Without this, an owner who never touched
     Gallery would find it "changed" when the Look itself was. */
  var REV = 2;
  var PREVIOUS = {
    gallery: { style: 'tiles', size: 'medium', position: 'bottom', bar: true, labels: false, accent: '#ffffff', hint: true,
      wallpaper: { type: 'gallery', value: 'rotate', every: 30, caption: true }, dim: 0.15,
      clock: { position: 'top-right', size: 'medium', seconds: false, date: true }, greeting: false,
      quiet: { on: false, after: 5, shift: true, art: false } },
    frame: { style: 'glass', size: 'small', position: 'bottom', bar: false, labels: 'focus', accent: '#ffffff', hint: false,
      wallpaper: { type: 'gallery', value: 'rotate', every: 60, caption: true }, dim: 0,
      clock: { position: 'top-right', size: 'small', seconds: false, date: false }, greeting: false,
      quiet: { on: true, after: 1, shift: true, art: true } },
    clock: { style: 'clear', size: 'small', position: 'bottom', bar: false, labels: 'focus', accent: '#ffffff', hint: false,
      wallpaper: { type: 'gradient', value: 'dusk', every: 30, caption: false }, dim: 0,
      clock: { position: 'center', size: 'huge', seconds: false, date: true }, greeting: true,
      quiet: { on: true, after: 5, shift: true, art: false } }
  };
  function lookOf(id) { for (var i = 0; i < LOOKS.length; i++) if (LOOKS[i].id === id) return LOOKS[i]; return LOOKS[0]; }

  /* What each settings section owns, for "Reset this section". The weather's
     city is kept: it took typing to choose. */
  var SECTIONS = {
    look: null,               // every setting a Look owns: reset means "put the Look back"
    dock: ['apps', 'tileColors', 'icons', 'allApps'],
    tiles: ['style', 'size', 'position', 'bar', 'labels', 'accent', 'hint'],
    background: ['wallpaper', 'dim'],
    clock: ['clock', 'greeting', 'weather'],
    quiet: ['quiet']
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function merge(base, extra) {
    var out = clone(base);
    Object.keys(extra || {}).forEach(function (k) {
      var v = extra[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && out[k] && typeof out[k] === 'object' && !Array.isArray(out[k])) out[k] = merge(out[k], v);
      else out[k] = v;
    });
    return out;
  }

  var HEX = /^#[0-9a-fA-F]{6}$/;
  var ENTRY = /^(app|dev|dock):[A-Za-z0-9._:\-]{1,120}$/;
  function oneOf(v, list, d) { return list.indexOf(v) >= 0 ? v : d; }
  function num(v, lo, hi, d) { v = Number(v); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; }
  function entries(a, max) {
    if (!Array.isArray(a)) return [];
    var seen = {}, out = [];
    a.forEach(function (x) { if (typeof x === 'string' && ENTRY.test(x) && !seen[x] && out.length < max) { seen[x] = 1; out.push(x); } });
    return out;
  }

  /* Everything read or saved is checked against what the dock can draw. */
  function clean(c) {
    var o = merge(DEFAULTS, c || {});
    o.look = oneOf(o.look, LOOK_IDS, 'gallery');
    o.apps = entries(o.apps, 8);
    o.row2 = entries(o.row2, 6).filter(function (e) { return e !== 'dock:lghome'; });
    var aa = o.allApps || {};
    o.allApps = { order: oneOf(aa.order, ['az', 'glasshouse'], 'az') };
    o.style = oneOf(o.style, ['tiles', 'glass', 'liquid', 'clear'], 'tiles');
    var tc = {};
    Object.keys(o.tileColors || {}).forEach(function (k) { if (ENTRY.test(k) && HEX.test(o.tileColors[k])) tc[k] = o.tileColors[k]; });
    o.tileColors = tc;
    var ic = {};
    Object.keys(o.icons || {}).forEach(function (k) { var v = o.icons[k]; if (ENTRY.test(k) && typeof v === 'string' && /^(\/|https:\/\/)[^"'<>\s\\]{1,300}$/.test(v)) ic[k] = v; });
    o.icons = ic;
    o.size = oneOf(o.size, ['small', 'medium', 'large'], 'medium');
    o.bar = !!o.bar; o.labels = o.labels === 'focus' ? 'focus' : !!o.labels; o.greeting = !!o.greeting; o.hint = !!o.hint;
    o.accent = HEX.test(o.accent) ? o.accent : '#ffffff';
    o.position = oneOf(o.position, ['bottom', 'middle'], 'bottom');
    var w = o.wallpaper || {};
    var type = w.type === 'upload' ? 'glasshouse' : w.type;   // the old dock's uploads live on in Glasshouse's own backgrounds
    var shown = oneOf(type, ['gallery', 'glasshouse', 'color', 'gradient'], 'gallery');
    /* Settings saved before 1.4 have no collection (o has the default's, merged
       in, so c is asked). Pictures were paintings then; another background
       takes the Look's, as nothing on screen shows it. */
    var coll = (c && c.wallpaper && c.wallpaper.collection) || (shown === 'gallery' ? 'paintings' : lookOf(o.look).set.wallpaper.collection);
    o.wallpaper = {
      type: shown,
      collection: oneOf(coll, COLLECTION_IDS, 'paintings'),
      value: type === w.type ? String(w.value || '').slice(0, 200) : '',
      every: [10, 30, 60].indexOf(Number(w.every)) >= 0 ? Number(w.every) : 30,
      caption: w.caption !== false
    };
    o.dim = num(o.dim, 0, 0.7, 0.15);
    var k = o.clock || {};
    o.clock = {
      show: !!k.show,
      position: oneOf(k.position, ['top-left', 'top-right', 'top-center', 'center', 'bottom-right'], 'top-right'),
      format: oneOf(String(k.format), ['12', '24'], '24'),
      seconds: !!k.seconds, date: !!k.date,
      size: oneOf(k.size, ['small', 'medium', 'large', 'huge'], 'medium')
    };
    var w2 = o.weather || {};
    o.weather = {
      show: !!w2.show, place: String(w2.place || '').slice(0, 80),
      lat: w2.lat === null || w2.lat === '' || w2.lat === undefined ? null : num(w2.lat, -90, 90, null),
      lon: w2.lon === null || w2.lon === '' || w2.lon === undefined ? null : num(w2.lon, -180, 180, null),
      units: oneOf(w2.units, ['c', 'f'], 'c')
    };
    var q = o.quiet || {};
    o.quiet = { on: !!q.on, after: [1, 2, 5, 10, 30].indexOf(Number(q.after)) >= 0 ? Number(q.after) : 5, shift: q.shift !== false, art: !!q.art };
    o.rev = REV;
    var saved = c && typeof c === 'object' && Object.keys(c).length > 0;
    if (saved && !(Number(c.rev) >= REV) && PREVIOUS[o.look] && same(PREVIOUS[o.look], o)) return applyLook(o, o.look);
    return o;
  }

  function kit() {
    try {
      if (window.Glasshouse) return window.Glasshouse;
      if (window.parent !== window && window.parent.Glasshouse) return window.parent.Glasshouse;
    } catch (e) {}
    return null;
  }

  function request(method, url, body, cb) {
    var x = new XMLHttpRequest();
    x.open(method, url, true);
    x.timeout = 10000;
    if (body) x.setRequestHeader('Content-Type', 'application/json');
    x.onload = function () {
      var r = null;
      try { r = JSON.parse(x.responseText); } catch (e) {}
      if (x.status >= 200 && x.status < 300 && r && r.ok !== false) return cb(null, r);
      cb(new Error((r && r.error) || 'HTTP ' + x.status), r);
    };
    x.onerror = x.ontimeout = function () { cb(new Error('Glasshouse is not answering')); };
    x.send(body ? JSON.stringify(body) : null);
  }

  /* The raw catalogue in the shape the kit's catalogue() gives: the same steps as home-kit.js. */
  function normalise(c) {
    var layout = c.layout || {}, hidden = layout.hidden || {}, hiddenRows = layout.hiddenRows || [];
    var hiddenApps = hidden.app || [], hiddenInputs = hidden.dev || [], folder = layout.folder || [];
    var appsOff = hiddenRows.indexOf('app') !== -1, inputsOff = hiddenRows.indexOf('dev') !== -1, order = c.order || {};
    function inOrder(list, ids) {
      if (!ids || !ids.length) return list.slice();
      var byId = {}, out = [], i;
      for (i = 0; i < list.length; i++) byId[list[i].id] = list[i];
      for (i = 0; i < ids.length; i++) if (byId[ids[i]]) { out.push(byId[ids[i]]); delete byId[ids[i]]; }
      for (i = 0; i < list.length; i++) if (byId[list[i].id]) out.push(list[i]);
      return out;
    }
    var apps = inOrder(c.apps || [], order.app).map(function (a) {
      return { id: a.id, title: a.title, icon: a.icon || null, hidden: appsOff || hiddenApps.indexOf(a.id) !== -1, folder: folder.indexOf(a.id) !== -1 };
    });
    var inputs = inOrder(c.devices || [], order.dev).map(function (d) {
      var unused = d.unused === true;
      return { id: d.id, title: d.name, port: d.port || 0, tuner: d.tuner === true, unused: unused,
        hidden: inputsOff || hiddenInputs.indexOf(d.id) !== -1 || (unused && layout.hideUnused === true) };
    });
    return { apps: apps, inputs: inputs };
  }

  /* cb(err, values): always asked of Glasshouse, so a change made on a phone shows. */
  function readStore(cb) {
    request('GET', '/api/home/store', null, function (err, r) {
      if (!err) return cb(null, (r && r.values) || {});
      var g = kit();
      if (!g) return cb(err);
      g.storage.all(cb);   // the route moved: the kit's own copy, read when the page loaded
    });
  }

  /* config with a Look chosen: its settings set, everything else kept */
  function applyLook(c, id) {
    var look = lookOf(id), out = clone(c);
    out.look = look.id;
    Object.keys(look.set).forEach(function (k) {
      var v = look.set[k];
      out[k] = v && typeof v === 'object' && out[k] && typeof out[k] === 'object' ? merge(out[k], v) : clone(v);
    });
    return clean(out);
  }

  /* true when a setting the chosen Look owns has been changed since */
  function same(a, b) {
    if (a && b && typeof a === 'object' && typeof b === 'object') {
      for (var k in a) if (a.hasOwnProperty(k) && !same(a[k], b[k])) return false;
      return true;
    }
    return a === b;
  }
  function lookChanged(c) {
    var set = lookOf(c.look).set;
    for (var k in set) if (set.hasOwnProperty(k) && !same(set[k], c[k])) return true;
    return false;
  }

  /* config with one section put back as it came: as the chosen Look has it, or else the defaults */
  function resetSection(c, name) {
    if (name === 'look') return applyLook(c, c.look);
    var out = clone(c), keys = SECTIONS[name] || [], set = lookOf(c.look).set;
    keys.forEach(function (k) {
      var v = set[k];
      out[k] = v === undefined ? clone(DEFAULTS[k]) : v && typeof v === 'object' ? merge(DEFAULTS[k], v) : clone(v);
    });
    if (name === 'clock' && c.weather) { out.weather.place = c.weather.place; out.weather.lat = c.weather.lat; out.weather.lon = c.weather.lon; }
    return clean(out);
  }

  /* Glasshouse's own TV app in the app list, to open from settings: its id is
     not part of the launcher API, so it is found by its name. */
  function glasshouseApp(apps) {
    for (var i = 0; i < (apps || []).length; i++) if (/^glasshouse$/i.test(apps[i].title || '')) return apps[i];
    for (i = 0; i < (apps || []).length; i++) if (/glasshouse/i.test(apps[i].id) || /^com\.tvweb\./.test(apps[i].id)) return apps[i];
    return null;
  }

  /*
   * A report on GitHub, through the issue forms in .github/ISSUE_TEMPLATE.
   * The TV's settings page finds the TV's details and saves them under
   * "report"; settings.html, which a phone opens from that page's code, builds
   * the link, because Glasshouse's QR codes hold 78 characters, too few for a
   * filled-in form. The person opens it and sends it from their own account:
   * nothing is sent from the TV. Only these fields go in, never the weather's
   * place, an address or a key.
   */
  var REPORT_KEY = 'report';
  var ISSUES = 'https://github.com/jubilant-slips/mantel/issues/new';
  var STYLE_NAMES = { tiles: 'colour tiles', glass: 'glass', liquid: 'liquid glass', clear: 'icons only' };
  function lookText(c) {
    return lookOf(c.look).name + ', ' + (STYLE_NAMES[c.style] || c.style) + (lookChanged(c) ? ', some of it changed' : '');
  }
  /* kind: 'problem' or 'tried'; facts as saved under "report"; c the settings */
  function reportUrl(kind, facts, c, version) {
    var f = facts || {}, q;
    /* the empty lines first leave the top of a text box for the person's own words */
    if (kind === 'tried') {
      var notes = [c ? 'Look: ' + lookText(c) + '.' : '', f.measured || ''].filter(function (s) { return s; }).join('\n\n');
      q = { template: '2-tried-it.yml', title: f.model ? 'Tried on ' + f.model : '', notes: notes ? '\n\n\n' + notes : '' };
    } else q = { template: '1-problem.yml', glasshouse: f.glasshouse, look: c ? lookText(c) : '', what: f.measured ? '\n\n\n' + f.measured : '' };
    q.model = f.model; q.webos = f.webos; q.mantel = version;
    return ISSUES + '?' + Object.keys(q).filter(function (k) { return q[k]; }).map(function (k) {
      return k + '=' + encodeURIComponent(String(q[k]).slice(0, 1500));
    }).join('&');
  }

  /* The last script error on this page, for a report: its message, and its
     file's own name and line, with any address taken out. */
  var lastError = null;
  window.addEventListener('error', function (e) {
    var text = String((e && e.message) || '').replace(/https?:\/\/\S+/g, '…').replace(/\b\d{1,3}(\.\d{1,3}){3}\b/g, '…');
    if (!text || /^Script error\.?$/.test(text)) return;   /* another origin's, which says nothing more */
    var file = String((e && e.filename) || '').split(/[?#]/)[0].split('/').pop();
    lastError = { text: text.slice(0, 200) + (file ? ' (' + file + (e.lineno ? ':' + e.lineno : '') + ')' : ''), at: new Date().getTime() };
  });

  var DockData = {
    DEFAULTS: DEFAULTS,
    SECTIONS: SECTIONS,
    LOOKS: LOOKS,
    lookOf: lookOf,
    COLLECTIONS: COLLECTIONS,
    collectionOf: collectionOf,
    pictures: pictures,
    applyLook: applyLook,
    lookChanged: lookChanged,
    clean: clean,
    resetSection: resetSection,
    glasshouseApp: glasshouseApp,
    merge: merge,
    kit: kit,
    reportUrl: reportUrl,
    lastError: function () { return lastError; },

    /* cb(facts or null): what the TV's settings page last found for a report */
    loadReport: function (cb) {
      readStore(function (err, values) { var f = !err && values[REPORT_KEY]; cb(f && typeof f === 'object' ? f : null); });
    },
    saveReport: function (facts, cb) {
      var g = kit();
      cb = cb || function () {};
      if (g) return g.storage.set(REPORT_KEY, facts, function (err) { cb(err || null); });
      request('POST', '/api/home/store', { key: REPORT_KEY, value: facts }, function (err) { cb(err || null); });
    },

    /* cb(err, config, found): found false when nothing was saved yet. */
    load: function (cb) {
      readStore(function (err, values) {
        if (err) return cb(err, clean({}), false);
        var v = values[KEY];
        cb(null, clean(v), !!v);
      });
    },

    save: function (config, cb) {
      var c = clean(config), g = kit();
      cb = cb || function () {};
      if (g) return g.storage.set(KEY, c, function (err) { cb(err || null, c); });
      request('POST', '/api/home/store', { key: KEY, value: c }, function (err) { cb(err || null, c); });
    },

    /*
     * The first time: the settings of Glasshouse Dock, the server patch Mantel began from, from its server if it
     * is still hooked into Glasshouse, else from seed.json beside this file
     * (a copy of the old dock's config.json, packed in by build.sh when present).
     */
    importOldDock: function (cb) {
      request('GET', '/api/dock/config', null, function (err, r) {
        if (!err && r && r.config) return cb(clean(r.config));
        var x = new XMLHttpRequest();
        x.open('GET', 'seed.json', true);
        x.onload = function () {
          var s = null;
          try { s = x.status === 200 ? JSON.parse(x.responseText) : null; } catch (e) {}
          cb(s && typeof s === 'object' ? clean(s.config || s) : null);
        };
        x.onerror = function () { cb(null); };
        x.send();
      });
    },

    catalogue: function (cb) {
      var g = kit();
      if (g) return g.catalogue(cb);
      request('GET', '/api/home/catalogue', null, function (err, c) { cb(err, err ? null : normalise(c)); });
    }
  };

  window.DockData = DockData;
})();
