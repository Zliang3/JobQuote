// Owner: Arman (A3). Verify JWT and check roles here.
export function requireAuth(req, res, next) {
  next();
}

export function requireRole(...roles) {
  return (req, res, next) => next();
}
