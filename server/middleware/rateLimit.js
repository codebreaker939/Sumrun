const buckets = new Map();

export function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 15, message } = {}) {
  return (req, res, next) => {
    const ip =
      (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
      req.socket?.remoteAddress ||
      'unknown';
    const now = Date.now();
    const entry = buckets.get(ip);

    if (!entry || now > entry.resetAt) {
      buckets.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (entry.count >= max) {
      return res.status(429).json({
        message: message || 'Too many requests. Please wait a few minutes and try again.'
      });
    }

    entry.count += 1;
    return next();
  };
}

