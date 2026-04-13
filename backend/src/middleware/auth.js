export function authMiddleware(req, _res, next) {
  const userId = req.headers['x-user-id'] || 'demo-user';
  req.user = { id: String(userId) };
  next();
}
