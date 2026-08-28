const jwt = require('jsonwebtoken');
require('dotenv').config();

function authMiddleware(requiredRoles = []) {
  return (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Neautorizovaný přístup' });
    }
    const token = auth.split(' ')[1];
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = payload;
      if (requiredRoles.length && !requiredRoles.includes(payload.role)) {
        return res.status(403).json({ error: 'Nemáte oprávnění' });
      }
      next();
    } catch (err) {
      return res.status(401).json({ error: 'Neplatný nebo vypršelý token' });
    }
  };
}

module.exports = authMiddleware;
