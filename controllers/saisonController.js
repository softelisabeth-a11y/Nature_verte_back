const { ValidationError, UniqueConstraintError } = require("sequelize");
const {
  Saison,
  Produit,
  PhotoProduit,
  DetailSaisonniere
} = require("../models");

module.exports = {
  async create(req, res) {
    const { lib_saison, date_debut, date_fin } = req.body;
    console.log("Creating saison with data:", req.body);
    Saison.create({ lib_saison, date_debut, date_fin })
      .then((saison) => {
        const message = `Saison crée avec succès.`;
        res.json({ message, data: saison });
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
  async createSainnalite(req, res) {
  try {
    const { saisonnalite } = req.body;

    const result = [];

    for (const item of saisonnalite) {
      const detail = await DetailSaisonniere.findOne({
        where: {
          id_saison: item.id_saison,
          id_produit: item.id_produit
        }
      });

      if (!detail) {
        result.push({
          id_saison: item.id_saison,
          id_produit: item.id_produit
        });
      }
    }

    if (result.length === 0) {
      return res.status(400).json({ message: "Aucun nouvel élément à insérer." });
    }

    const created = await DetailSaisonniere.bulkCreate(result);

    return res.json({
      message: "Détail(s) créé(s) avec succès.",
      data: created
    });

  } catch (error) {
    console.error(error);

    if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
      return res.status(400).json({ message: error.message });
    }

    return res.status(500).json({
      message: "Veuillez réessayer dans quelques instants."
    });
  }
},
 
  async read(req, res) {
      Saison.findAll({ order: ["lib_saison"] })
        .then((saison) => {
          const message = "La liste des saisons a bien été récupérée.";
          res.json({ message, data: saison });
        })
        .catch((error) => {
          const message = `La liste des saisons n'a pu etre recupérée.Réessayez dans quelques instant`;
          res.status(500).json({ message, data: error });
        });
  },
  async read_with_produit(req, res) {
      Saison.findAll({ order: ["lib_saison"],  include: [
    { 
      model: Produit,
      include: [
        { model: PhotoProduit }  // Inclusion des photos du produit
      ]
    }
  ] })
        .then((saison) => {
          const message = "La liste des saisons a bien été récupérée.";
          res.json({ message, data: saison });
        })
        .catch((error) => {
          const message = `La liste des saisons n'a pu etre recupérée.Réessayez dans quelques instant`;
          res.status(500).json({ message, data: error });
        });
  },
  
  async update(req, res) {
    const id = req.params.id_saison;
    Saison.update(req.body, {
      where: { id_saison: id },
    })
      .then((_) => {
        return Saison.findByPk(id).then((saison) => {
          if (saison === null) {
            const message =
              "La saison demandée n'existe pas.Réessayez avec un autre identifiant.";
            return res.status(404).json({ message });
          }

          const message = `La Saison ${saison.lib_saison} a bien été modifié.`;
          res.json({ message, data: saison });
        });
      })
      .catch((error) => {
        if (error instanceof ValidationError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        if (error instanceof UniqueConstraintError) {
          return res.status(400).json({ message: error.message, data: error });
        }

        const message =
          "La saison n'a pas pu etre modifié.Réessayez dans quelques instant";
        res.status(500).json({ message, data: error });
      });
  },
    async delete(req, res) {
  try {
    const { id } = req.params;

    // Vérifier si la saison existe
    const saison = await Saison.findByPk(id);
    if (!saison) {
      return res.status(404).json({ message: "Saison non trouvée." });
    }

    // Vérifier s'il existe des détails liés à cette saison
    const verify = await DetailSaisonniere.findOne({
      where: { id_saison: id }
    });

    if (verify) {
      return res
        .status(409)
        .json({ message: "Impossible de supprimer : des données liées existent." });
    }

    // Supprimer la saison
    await saison.destroy();

    res.json({ message: "Saison supprimée avec succès." });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
},

 async deleteSaisonnalite(req, res) {
  try {
    const { saisonnalite } = req.body;

    for (const item of saisonnalite) {
      await DetailSaisonniere.destroy({
        where: {
          id_saison: item.id_saison,
          id_produit: item.id_produit
        }
      });
    }

    return res.json({
      message: "Produit(s) retiré(s) avec succès.",
      data: saisonnalite
    });

  } catch (error) {
    console.error(error);

    if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
      return res.status(400).json({ message: error.message });
    }

    return res.status(500).json({
      message: "Veuillez réessayer dans quelques instants."
    });
  }
}
,

// async deleteSainnalite(req, res) {
//   try {
//     const { saisonnalite } = req.body;

//     const conditions = saisonnalite.map(item => ({
//       id_saison: item.id_saison,
//       id_produit: item.id_produit
//     }));

//     await DetailSaisonniere.destroy({
//       where: {
//         [Op.or]: conditions
//       }
//     });

//     return res.json({
//       message: "Produit(s) retiré(s) avec succès.",
//       data: saisonnalite
//     });

//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       message: "Veuillez réessayer dans quelques instants."
//     });
//   }
// }



};
