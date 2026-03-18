const { ValidationError, UniqueConstraintError } = require("sequelize");
const { AlertNouveaute } = require("../models");

module.exports = {
  async create(req, res) {
    const { email } = req.body;
    AlertNouveaute.create({ email })
      .then((alertNouv) => {
        const message = `Merci de vous avoir abonné.`;
        res.json({ message, data: alertNouv });
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        const message = "Veillez réessayé dans quelques instant";
        res.status(500).json({ message, data: error });
      });
  },

  async read(req, res) {
    AlertNouveaute.findAll()
      .then((alertNouv) => {
        const message = "La liste des emails a bien été récupérée.";
        res.json({ message, data: alertNouv });
      })
      .catch((error) => {
        const message = `La liste des avis n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },

   async update(req, res) {
  try {
    const alert = await AlertNouveaute.findByPk(req.params.id);

    if (!alert) {
      return res.status(404).json({ message: "Email introuvable." });
    }

    await alert.update(req.body);
console.log("req.body", req.body)
    res.json({
      message: "Status mis à jour avec succès.",
      data: alert
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la mise à jour du status.",
      error: error.message
    });
  }
},


async delete (req, res) {
  try {
    const email = await AlertNouveaute.findByPk(req.params.id);
    if (!email) return res.status(404).json({ message: "Email non trouvée." });

    await email.destroy();
    res.json({ message: "Email supprimé avec succès." });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
} 

};
