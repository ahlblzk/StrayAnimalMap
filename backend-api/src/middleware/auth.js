export function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_TOKEN || "local-admin-token";
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  if (token !== expected) {
    return res.status(401).json({ error: "unauthorized" });
  }
  next();
}
