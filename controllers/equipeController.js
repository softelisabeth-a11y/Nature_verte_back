const { ValidationError, UniqueConstraintError } = require("sequelize");

const {
  sequelize,
  Equipe,
} = require("../models");

module.exports = {
 
  async read(req, res) {
    if (req.query.nom) {
      const nom = req.query.nom;
      const limit = parseInt(req.query.limit) || 5;

      if (nom.length < 1) {
        const message = `Le terme de recherche doit contenir au moins 2 caractères.`;
        return res.status(400).json({ message });
      }
      return Equipe.findAndCountAll({
        where: {
          nom: {
            [Op.like]: `%${nom}%`,
          },
        },
        order: [["id_employe", "Asc"]],
        limit: limit,
      }).then(({ count, rows }) => {
        const message = `Il y a ${count}  nom(s) qui correspond(ent) au terme de recherche ${nom}.`;
        res.json({ message, data: rows });
      });
    } else {
      Equipe.findAll({ order: [["id_employe", "Asc"]] })
        .then((equipe) => {
          const message = "La liste des employés a bien été récupérée.";
          res.json({ message, data: equipe });
        })
        .catch((error) => {
          const message = `La liste des employés n'a pu etre recupérée.Réessayez dans quelques instant`;
          res.status(500).json({ message, data: error });
        });
    }
  },
  async create(req, res) {
  try {
    const { nom, prenom, fonction, etat } = req.body;
    let photoPath = null;

    if (req.files && req.files.length > 0) {
      photoPath = req.files[0].filename;
    }

    const equipe = await Equipe.create({
      nom,
      prenom,
      fonction,
      etat,
      photo: photoPath
    });

    res.status(201).json({
      message: "Employé créé avec succès",
      equipe
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erreur lors de la création de l'employé",
      error: error.message
    });
  }
},

  
   async update(req, res) {
  try {
    const employeUp = await Equipe.findByPk(req.params.id);

    if (!employeUp) {
      return res.status(404).json({ message: "Employé introuvable." });
    }
    const { nom, prenom, fonction, etat } = req.body;

    if (req.files && req.files.length > 0) {
      // S’il y a une nouvelle photo, on la remplace
      await employeUp.update({
        nom,
        prenom,
        fonction,
        etat,
        photo: req.files[0].filename
      });
    } else {
      // Sinon, on met juste à jour les champs texte
      await employeUp.update({
        nom,
        prenom,
        fonction,
        etat,
      });
    }

    res.json({
      message: "Employé mis à jour avec succès.",
      data: employeUp
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Erreur lors de la mise à jour de l'employé.",
      error: error.message
    });
  }
},

  async delete (req, res) {
  try {
    const employe = await Equipe.findByPk(req.params.id);
    if (!employe) return res.status(404).json({ message: "Employé non trouvée." });

    await employe.destroy();
    res.json({ message: "Employé supprimé avec succès." });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
} 
  
};
