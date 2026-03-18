const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Users } = require('../../models');
const auth = require('../../middlewares/authMiddleware');

router.get('/me', auth, (req, res) => {
  res.json({ user: req.user });
});

// Enregistrement
router.post('/register', async (req, res) => {
  try {
    const { nom, email, mot_de_passe, role } = req.body;
    const hash = await bcrypt.hash(mot_de_passe, 10);
    const user = await Users.create({ nom, email, mot_de_passe: hash, role });
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Connexion
router.post('/login', async (req, res) => {
  try {
    const { nom, mot_de_passe } = req.body;
    const user = await Users.findOne({ where: { nom } });
    if (!user) return res.status(401).json({ message: 'L\'utilisateur n\'existe pas.' });

    const isValid = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
    if (!isValid) return res.status(401).json({ message: 'nom ou mot de passe incorrect.' });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ token, user});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
