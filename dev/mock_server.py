#!/usr/bin/env python3
"""
A stand-in for Glasshouse, to try the launcher in a computer's browser.

    python3 dev/mock_server.py [--tv <tv-ip>] [--port 8765] [--kit PATH]
                               [--store PATH] [--only ID,ID,...]
                               [--wallpaper FILE]

Serves launcher/ at /home/launcher/ with Glasshouse's real home-kit.js added
to the start page, as Glasshouse does: from --kit (a Glasshouse checkout's
server/assets/home-kit.js), or else fetched from the TV. Read-only to the TV: the app list,
icons, Glasshouse's wallpaper and the old dock's settings are fetched from it
with GET; opening an app, recent apps and saving settings never reach it
(opens are printed, settings are kept in dev/store.json).

Without --tv, a small built-in app list is used. Query ?covered=1 on
/api/dev/cover, or ?covered=0, flips what the heartbeat reports.

For screenshots: --store keeps settings in another file (dev/demo/store.json
holds the README's), and --only leaves just the listed apps and inputs in the
TV's list, so nothing else installed on it shows. --wallpaper stands in for
Glasshouse's background (the Glass look's) when the TV has none uploaded.
"""
import argparse, json, os, re, sys, urllib.request, urllib.error
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LAUNCHER = os.path.join(ROOT, 'launcher')
STORE = os.path.join(ROOT, 'dev', 'store.json')
TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.json': 'application/json',
         '.jpg': 'image/jpeg', '.png': 'image/png', '.md': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml'}

FAKE_CATALOGUE = {
    'ok': True,
    'apps': [{'id': 'youtube.leanback.v4', 'title': 'YouTube', 'icon': None},
             {'id': 'tv.stremioorigin.app', 'title': 'Stremio', 'icon': None},
             {'id': 'com.crunchyroll.webos', 'title': 'Crunchyroll', 'icon': None},
             {'id': 'com.tvweb.app', 'title': 'Glasshouse', 'icon': None}],   # a stand-in id: found by its name
    'devices': [{'id': 'hdmi1', 'name': 'HDMI 1', 'port': 1},
                {'id': 'hdmi2', 'name': 'HDMI 2', 'port': 2, 'unused': True}],   # nothing connected
    'layout': {}, 'order': {}
}
state = {'covered': False, 'opens': []}


def tv_get(path):
    if not ARGS.tv:
        return None, None
    try:
        with urllib.request.urlopen('http://%s:8080%s' % (ARGS.tv, path), timeout=6) as r:
            return r.read(), r.headers.get('Content-Type', 'application/octet-stream')
    except (urllib.error.URLError, OSError):
        return None, None


def read_store():
    try:
        with open(STORE) as f:
            return json.load(f)
    except (OSError, ValueError):
        return {}


class H(BaseHTTPRequestHandler):
    def log_message(self, fmt, *a):
        if '/api/home/beat' not in self.path:
            sys.stderr.write('%s\n' % (fmt % a))

    def send(self, code, body, ctype='application/json'):
        if isinstance(body, (dict, list)):
            body = json.dumps(body).encode()
        elif isinstance(body, str):
            body = body.encode()
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-cache')
        self.end_headers()
        self.wfile.write(body)

    def body(self):
        n = int(self.headers.get('Content-Length') or 0)
        try:
            return json.loads(self.rfile.read(n) or b'{}')
        except ValueError:
            return {}

    def do_GET(self):
        u = urlparse(self.path)
        p, q = u.path, parse_qs(u.query)
        if p in ('/', '/home/launcher'):
            self.send_response(302); self.send_header('Location', '/home/launcher/'); self.end_headers(); return
        if p.startswith('/home/launcher/'):
            rel = p[len('/home/launcher/'):] or 'index.html'
            f = os.path.normpath(os.path.join(LAUNCHER, rel))
            if rel == 'seed.json':   # build.sh packs it in beside index.html
                f = os.path.join(ROOT, 'seed.json')
            if not (f.startswith(LAUNCHER + os.sep) or f == os.path.join(ROOT, 'seed.json')) or not os.path.isfile(f):
                return self.send(404, {'ok': False, 'error': 'not found'})
            data = open(f, 'rb').read()
            if rel == 'index.html':   # as Glasshouse does: the kit first in <head>
                data = re.sub(rb'<head(\s[^>]*)?>', lambda m: m.group(0) + b'<script src="/assets/home-kit.js"></script>', data, count=1)
            return self.send(200, data, TYPES.get(os.path.splitext(f)[1], 'application/octet-stream'))
        if p == '/assets/home-kit.js':
            if os.path.isfile(ARGS.kit):
                return self.send(200, open(ARGS.kit, 'rb').read(), TYPES['.js'])
            data, _ = tv_get('/assets/home-kit.js')
            if data:
                return self.send(200, data, TYPES['.js'])
            return self.send(404, 'console.error("home-kit.js: give --kit or --tv")', TYPES['.js'])
        if p.startswith('/assets/'):   # Glasshouse's fonts and qr.js, from the checkout beside --kit, else the TV
            f = os.path.normpath(os.path.join(os.path.dirname(ARGS.kit), p[len('/assets/'):]))
            if f.startswith(os.path.dirname(ARGS.kit) + os.sep) and os.path.isfile(f):
                ctype = {'.ttf': 'font/ttf'}.get(os.path.splitext(f)[1], TYPES.get(os.path.splitext(f)[1], 'application/octet-stream'))
                return self.send(200, open(f, 'rb').read(), ctype)
            data, ctype = tv_get(p)
            return self.send(200, data, ctype) if data else self.send(404, {'ok': False, 'error': 'not found'})
        if p == '/api/caps':   # the address a phone can reach and Glasshouse's version; its token is never passed on
            data, _ = tv_get('/api/caps')
            try:
                caps = json.loads(data) if data else {}
            except ValueError:
                caps = {}
            # without a TV, this server's own address, so the QR codes can be seen
            origin = caps.get('origin') or (None if ARGS.tv else 'http://' + self.headers.get('Host', 'localhost'))
            return self.send(200, {'ok': True, 'origin': origin, 'version': caps.get('version') or 'dev'})
        if p == '/api/stats':   # a stand-in for the model and webOS version a report falls back on
            return self.send(200, {'ok': True, 'device': {'model': 'OLED65B4PUA'}, 'system': {'webos': '10.3.2'}})
        if p == '/api/home/catalogue':
            data, _ = tv_get('/api/home/catalogue')
            c = json.loads(data) if data else FAKE_CATALOGUE
            if ARGS.only:
                keep = ARGS.only.split(',')
                c['apps'] = [a for a in c.get('apps', []) if a.get('id') in keep]
                c['devices'] = [d for d in c.get('devices', []) if d.get('id') in keep]
            return self.send(200, c)
        if p == '/api/home/store':
            return self.send(200, {'ok': True, 'values': read_store()})
        if p in ('/api/home/icon', '/api/home/wallpaper', '/api/dock/config'):
            data, ctype = tv_get(self.path)
            if not data and p == '/api/home/wallpaper' and ARGS.wallpaper:
                data, ctype = open(ARGS.wallpaper, 'rb').read(), 'image/jpeg'
            return self.send(200, data, ctype) if data else self.send(404, {'ok': False, 'error': 'not found'})
        if p == '/api/home/recents':
            return self.send(200, {'ok': True, 'apps': [{'id': 'youtube.leanback.v4', 'title': 'YouTube'}]})
        if p == '/api/home/recents/image':
            return self.send(404, {'ok': False})
        if p == '/api/dev/cover':
            state['covered'] = q.get('covered', ['0'])[0] == '1'
            return self.send(200, {'ok': True, 'covered': state['covered']})
        if p == '/api/dev/opens':
            return self.send(200, {'ok': True, 'opens': state['opens']})
        self.send(404, {'ok': False, 'error': 'not found'})

    def do_POST(self):
        p = urlparse(self.path).path
        b = self.body()
        if p == '/api/home/beat':
            return self.send(200, {'ok': True, 'launcher': 'dev', 'build': 'dev', 'covered': state['covered'], 'layoutVersion': 1})
        if p == '/api/home/store':
            s = read_store()
            if b.get('value') is None:
                s.pop(b.get('key'), None)
            else:
                s[b.get('key')] = b.get('value')
            with open(STORE, 'w') as f:
                json.dump(s, f, indent=1)
            return self.send(200, {'ok': True})
        if p in ('/api/home/open', '/api/home/recents'):
            state['opens'].append(b)
            print('OPEN (not sent to the TV):', json.dumps(b), flush=True)
            return self.send(200, {'ok': True})
        self.send(404, {'ok': False, 'error': 'not found'})


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--tv', default='')
    ap.add_argument('--port', type=int, default=8765)
    ap.add_argument('--kit', default=os.path.expanduser('~/code/glasshouse/server/assets/home-kit.js'))
    ap.add_argument('--store', default=STORE)
    ap.add_argument('--only', default='')
    ap.add_argument('--wallpaper', default='')
    ARGS = ap.parse_args()
    STORE = os.path.abspath(ARGS.store)
    print('http://localhost:%d/home/launcher/  (TV: %s)' % (ARGS.port, ARGS.tv or 'none, built-in app list'), flush=True)
    ThreadingHTTPServer(('127.0.0.1', ARGS.port), H).serve_forever()
