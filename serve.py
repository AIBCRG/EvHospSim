#!/usr/bin/env python3
"""Local server for the EvHosp hospital simulator.

Serves the page and writes recordings to disk:  python serve.py  then open http://localhost:8000
"""
import argparse, os, re, sys
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

p = argparse.ArgumentParser()
p.add_argument('--port', type=int, default=8000)
p.add_argument('--root', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'web'))
p.add_argument('--out', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'recordings'))
args = p.parse_args()
SAFE = re.compile(r'^[A-Za-z0-9_.-]+$')


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=args.root, **k)

    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def do_GET(self):
        if self.path.split('?')[0].endswith('/api/ping'):
            body = b'evact'
            self.send_response(200); self.send_header('Content-Type', 'text/plain'); self.send_header('Content-Length', str(len(body))); self.end_headers(); self.wfile.write(body)
            return
        super().do_GET()

    def do_POST(self):
        m = re.search(r'/api/append/([^/]+)/([^/?]+)$', self.path)
        n = int(self.headers.get('Content-Length', 0))
        data = self.rfile.read(n)
        if not m or not SAFE.match(m.group(1)) or not SAFE.match(m.group(2)):
            self.send_response(400); self.end_headers(); return
        d = os.path.join(args.out, m.group(1)); os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, m.group(2)), 'ab') as f:
            f.write(data)
        self.send_response(200); self.send_header('Content-Length', '0'); self.end_headers()


if __name__ == '__main__':
    if not os.path.isdir(args.root):
        sys.exit(f'Page folder not found: {args.root}')
    print(f'Simulator at http://localhost:{args.port}   recordings -> {args.out}')
    ThreadingHTTPServer(('127.0.0.1', args.port), Handler).serve_forever()
