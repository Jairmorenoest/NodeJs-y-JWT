import jwt from 'jsonwebtoken';

export function auth(req, res, next) {
  const header = req.headers['authorization'];
  if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ msg: 'Token requerido' });
  const token = header.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ msg: 'Token inválido o expirado' });
  }
}

export function allowRoles(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ msg: 'No autenticado' });
    if (!roles.includes(req.user.role)) return res.status(403).json({ msg: 'Acceso denegado: rol insuficiente' });
    next();
  };
}