const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // const token = req.headers['authorization'];
  // if (!token) return res.status(401).json({ message: 'Token manquant.' });

  // try {
  //   const decoded = jwt.verify(token, process.env.JWT_SECRET);
  //   req.user = decoded; // contient l'id et le rôle
  //   next();
  // } catch (err) {
  //   return res.status(403).json({ message: 'Token invalide.' });
  // }


const authHeader = req.headers['authorization'];
if (!authHeader) return res.status(401).json({ message: 'Token manquant.' });

// Supprime "Bearer " pour ne garder que le token
const token = authHeader.split(' ')[1];

if (!token) return res.status(401).json({ message: 'Token manquant.' });

try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = decoded; // contient l'id et le rôle
  next();
} catch (err) {
  console.error("Erreur JWT:", err.message);
  return res.status(403).json({ message: 'Token invalide.' });
}



};


