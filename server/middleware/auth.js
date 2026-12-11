import jwt from 'jsonwebtoken';

export function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  const token = header.slice(7);
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'sumrun_infratech_jwt_secret_key_2026_change_in_prod'
    );
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired session token' });
  }
}

