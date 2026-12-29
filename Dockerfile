## Stage 1: build the app (Vite; Create React App until 2026-12-08)
FROM docker.io/library/node:26-alpine AS builder
WORKDIR /home/node/app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY index.html datenschutz.html impressum.html tsconfig.json vite.config.ts ./
COPY public public
COPY src src
RUN npm run build


## Stage 2: serve the static build with nginx
# nginx-unprivileged (2026-08-29): identical nginx, but the master process
# runs as uid 101 and listens on 8080 — no root phase, so the deployment can
# satisfy the `restricted` Pod Security Standard.
# 2026-12-08: off stable-alpine3.21 (Alpine 3.21 is out of support since
# November 2026) to a versioned tag on the current stable branch, from the
# image's current home (nginx/, not the old nginxinc/ namespace).
FROM docker.io/nginx/nginx-unprivileged:1.30.8-alpine@sha256:6d0c064fead7c19190cfaefb10a39281936be40cf2420da36596c74b4ebd82fd
USER root
# Patch OS packages to the current Alpine security level (the base can lag
# behind the Alpine repo's security fixes between nginx releases).
RUN apk update && apk upgrade --no-cache
# /datenschutz without .html (2026-12-29): a path without extension is tried
# as <path>.html too. Fails the build if the stock config changes.
RUN sed -i 's|index  index.html index.htm;|index  index.html index.htm;\n        try_files $uri $uri.html $uri/ =404;|' /etc/nginx/conf.d/default.conf \
 && grep -q 'try_files' /etc/nginx/conf.d/default.conf
# Health server for the kubelet's probes (2026-12-28): its own port, 8081,
# which is not in the Service, so no route leads to it: the probe path
# is never on the internet and the site's paths stay probe-free.
RUN printf '%s\n' 'server {' '  listen 8081;' '  access_log off;' '  location = /healthz { default_type text/plain; return 200 ok; }' '  location / { return 404; }' '}' > /etc/nginx/conf.d/health.conf
USER 101

COPY --from=builder /home/node/app/dist /usr/share/nginx/html/

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
