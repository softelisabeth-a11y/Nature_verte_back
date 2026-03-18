require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize } = require('../models');
const Utilisateur = require('../models/Users')(sequelize, require('sequelize').DataTypes);

const adminParDefaut = {
  nom: process.env.ADMIN_NOM || 'admin',
  email: process.env.ADMIN_EMAIL || 'admin@admin.com',
  mot_de_passe: process.env.ADMIN_PASSWORD || 'admin@cmdePro',
  role: process.env.ADMIN_ROLE || 'admin',
  actif: true
};

async function creerAdminSiAbsent() {
  try {
    await sequelize.authenticate();
    console.log('✅ Connexion à la base réussie.');

    const adminExiste = await Utilisateur.findOne({ where: { email: adminParDefaut.email } });

    if (!adminExiste) {
      const hash = await bcrypt.hash(adminParDefaut.mot_de_passe, 10);
      await Utilisateur.create({
        ...adminParDefaut,
        mot_de_passe: hash
      });
      console.log('✅ Compte admin créé avec succès.');
    } else {
      console.log('ℹ️ Le compte admin existe déjà.');
    }

  } catch (err) {
    console.error('❌ Erreur lors de la création de l\'admin :', err);
  }
}

module.exports = creerAdminSiAbsent;
