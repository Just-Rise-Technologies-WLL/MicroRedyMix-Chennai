# =============================================================================
# Stage 1: Build React 19 + Vite 5 Production Bundle (SPA + api/contact.php)
# =============================================================================
FROM node:20-alpine AS frontend_builder

WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci || npm install

COPY . .
RUN npm run build

# =============================================================================
# Stage 2: Single Runtime Container (Nginx + PHP 8.4-FPM + Supervisor + msmtp)
#          Follows Master Server Deployment Playbook (127.0.0.1:8088)
# =============================================================================
FROM php:8.4-fpm-bookworm

RUN apt-get update && apt-get install -y --no-install-recommends \
    nginx \
    supervisor \
    msmtp \
    msmtp-mta \
    ca-certificates \
    curl \
    && docker-php-ext-install -j$(nproc) opcache \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Ensure PHP-FPM workers can read Docker MAIL_* environment variables via getenv()
RUN echo "clear_env = no" >> /usr/local/etc/php-fpm.d/www.conf

# PHP upload limits (10MB floor plans / DWG attachments), OPcache & msmtp sendmail path
RUN { \
    echo "upload_max_filesize = 16M"; \
    echo "post_max_size = 20M"; \
    echo "memory_limit = 128M"; \
    echo "max_execution_time = 60"; \
    echo "opcache.enable = 1"; \
    echo "opcache.memory_consumption = 64"; \
    echo "opcache.interned_strings_buffer = 8"; \
    echo "opcache.max_accelerated_files = 4000"; \
    echo "opcache.validate_timestamps = 0"; \
    echo "sendmail_path = \"/usr/bin/msmtp -t -i\""; \
} > /usr/local/etc/php/conf.d/app-php.ini

# Copy compiled React SPA + api/contact.php into Nginx web root
RUN rm -rf /usr/share/nginx/html/*
COPY --from=frontend_builder /app/dist/ /usr/share/nginx/html/
RUN chown -R www-data:www-data /usr/share/nginx/html

# Apply Nginx, Supervisor & SMTP entrypoint configs
RUN rm -f /etc/nginx/sites-enabled/default /etc/nginx/conf.d/default.conf
COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY docker/supervisord.conf /etc/supervisor/conf.d/supervisord.conf
COPY docker/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

EXPOSE 80
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
CMD ["/usr/bin/supervisord", "-n", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
