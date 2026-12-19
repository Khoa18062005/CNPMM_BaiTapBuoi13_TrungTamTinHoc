const express = require('express');
const env = require('./config/env');
const corsMiddleware = require('./config/cors');
const apiRateLimiter = require('./config/rateLimit');
const securityMiddleware = require('./middlewares/security');
const requestLogger = require('./middlewares/requestLogger');
const notFoundHandler = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');
const routes = require('./routes');

const app = express();

// Bắt buộc khi deploy sau reverse proxy (Render, Nginx, Cloudflare...)
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Core middlewares
app.use(securityMiddleware);
app.use(corsMiddleware);
app.use(requestLogger);
app.use(express.json({ limit: env.jsonBodyLimit }));
app.use(express.urlencoded({ extended: false, limit: env.jsonBodyLimit }));

// Giới hạn tốc độ cho các endpoint /api
app.use('/api', apiRateLimiter);

// Routes
app.use('/', routes);

// 404 & Centralized Error Handler
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
