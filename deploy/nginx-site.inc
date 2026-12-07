# Shared by the http and https servers of mqstudio.co. Installed to /etc/nginx/snippets/mqstudio.conf.
root /var/www/mqstudio;
index index.html;
error_page 404 /404.html;

add_header X-Content-Type-Options "nosniff" always;

gzip on;
gzip_vary on;
gzip_types text/css application/javascript application/json application/xml text/xml image/svg+xml;

location = /api/contact {
    limit_req zone=mqstudio_contact burst=5 nodelay;
    limit_req_status 429;
    client_max_body_size 64k;
    proxy_pass http://127.0.0.1:5011;
    proxy_read_timeout 60s;
}

# Hashed build files never change.
location /static/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
    add_header X-Content-Type-Options "nosniff" always;
    try_files $uri =404;
}

location /images/ {
    expires 7d;
    try_files $uri =404;
}

# Every page is a file: /usluge -> usluge.html. "expires -1" = always ask the server, so a deploy is seen at once.
location = / {
    expires -1;
    try_files /index.html =404;
}
location / {
    expires -1;
    rewrite ^(/.+)/$ $1 permanent;
    try_files $uri $uri.html =404;
}
