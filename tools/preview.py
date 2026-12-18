from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os
os.chdir('docs')
class Static(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()
print('http://127.0.0.1:8765/', os.getpid(), flush=True)
ThreadingHTTPServer(('127.0.0.1',8765),Static).serve_forever()
