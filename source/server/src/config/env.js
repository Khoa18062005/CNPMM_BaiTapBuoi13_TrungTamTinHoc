const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const parsePositiveInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
};

const parseCorsOrigins = (value) => {
  if (!value || value.trim() === '*') {
    return '*';
  }
  const list = value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  return list.length > 0 ? list : '*';
};

const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';
const isTest = nodeEnv === 'test';

const env = Object.freeze({
  nodeEnv,
  isProduction,
  isTest,
  host: process.env.HOST || '0.0.0.0',
  port: parsePositiveInt(process.env.PORT, 3000),
  corsOrigins: parseCorsOrigins(process.env.CORS_ORIGIN),
  jsonBodyLimit: process.env.JSON_BODY_LIMIT || '10kb',
  logFormat: process.env.LOG_FORMAT || (isProduction ? 'combined' : 'dev'),
  rateLimit: Object.freeze({
    windowMs: parsePositiveInt(process.env.RATE_LIMIT_WINDOW_MS, 15 * 60 * 1000),
    max: parsePositiveInt(process.env.RATE_LIMIT_MAX, 200),
  }),
});

module.exports = env;
