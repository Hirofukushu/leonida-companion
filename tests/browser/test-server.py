from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Event

outage = Event()

class Handler(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path not in ('/__test/outage/on', '/__test/outage/off'):
            self.send_error(404)
            return
        if self.path.endswith('/on'):
            outage.set()
        else:
            outage.clear()
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        if outage.is_set():
            self.send_error(503)
            return
        super().do_GET()

ThreadingHTTPServer(('127.0.0.1', 4173), Handler).serve_forever()
