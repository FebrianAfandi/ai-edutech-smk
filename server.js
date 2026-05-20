// Zero-dependency Local Development Server for EduAI static application
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    // Resolve clean paths, ignoring query params/hashes
    let cleanUrl = req.url.split('?')[0].split('#')[0];
    let filePath = path.join(__dirname, cleanUrl === '/' ? 'index.html' : cleanUrl);
    
    // Prevent directory traversal attacks
    if (!filePath.startsWith(__dirname)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('Forbidden');
        return;
    }

    let extname = path.extname(filePath);
    let contentType = MIME_TYPES[extname] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                // Fallback for SPA routing if needed (optional), but here we want to serve 404 for missing static files
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<div style="font-family:sans-serif; text-align:center; padding:50px;"><h1>404 File Not Found</h1><p>Berkas yang Anda cari tidak ditemukan di server lokal EduAI.</p></div>', 'utf-8');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end(`Server Error: ${error.code}`);
            }
        } else {
            // Enable CORS and disable caching during development
            res.writeHead(200, { 
                'Content-Type': contentType,
                'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
                'Access-Control-Allow-Origin': '*'
            });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(` EduAI local server is running!`);
    console.log(` URL: http://localhost:${PORT}/`);
    console.log(` Tekan Ctrl+C untuk mematikan server.`);
    console.log(`==================================================`);
});
