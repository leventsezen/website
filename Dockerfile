FROM nginxinc/nginx-unprivileged:stable-alpine
LABEL org.opencontainers.image.source="https://github.com/leventsezen/website"
LABEL org.opencontainers.image.description="Levent SEZEN website"
COPY docker/default.conf /etc/nginx/conf.d/default.conf
COPY dist/index.html dist/style.css dist/app.js /usr/share/nginx/html/
COPY dist/images/ /usr/share/nginx/html/images/
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
