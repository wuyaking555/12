# Simple HTTP server for Plant vs Zombies game
import http.server
import socketserver
import os

os.chdir(r'C:\Users\dyy\Documents\trae_projects\123\plant-vs-zombies')

PORT = 8080

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving at http://localhost:{PORT}")
    httpd.serve_forever()