const { ValidationError, UniqueConstraintError } = require("sequelize");
const {
  Statut, Produit, DisponibiliteProduit, PhotoProduit} = require("../models");


module.exports = {

  async create(req, res) {
    const { lib_statut } = req.body;
    Statut.create({ lib_statut })
      .then((statut) => {
        const message = `Statut crée avec succès.`;
        res.json({ message, data: statut });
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

   async createDisponibilite(req, res) {
  try {
    const { disponibilite } = req.body;

    const result = [];

    for (const item of disponibilite) {
      const detail = await DisponibiliteProduit.findOne({
        where: {
          id_statut: item.id_statut,
          id_produit: item.id_produit
        }
      });

      if (!detail) {
        result.push({
          id_statut: item.id_statut,
          id_produit: item.id_produit
        });
      }
    }

    if (result.length === 0) {
      return res.status(400).json({ message: "Aucun nouvel élément à insérer." });
    }

    const created = await DisponibiliteProduit.bulkCreate(result);

    return res.json({
      message: "Disponibilité créé(s) avec succès.",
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
  

  async read_with_produit(req, res) {
      Statut.findAll({
  order: [["id_statut", "ASC"]],  // ordre croissant sur la colonne lib_statut
  include: {
    model: Produit,
    include: [
            { model: PhotoProduit }  // Inclusion des photos du produit
          ]
  }
})
        .then((statut) => {
          const message = "La liste des statuts a bien été récupérée.";
          res.json({ message, data: statut });
        })
        .catch((error) => {
          const message = `La liste des statuts n'a pu etre recupérée.Réessayez dans quelques instant`;
          res.status(500).json({ message, data: error });
        });
  },

    async read(req, res) {
      Statut.findAll({ order: ["lib_statut"] })
        .then((statut) => {
          const message = "La liste des status a bien été récupérée.";
          res.json({ message, data: statut });
        })
        .catch((error) => {
          const message = `La liste des status n'a pu etre recupérée.Réessayez dans quelques instant`;
          res.status(500).json({ message, data: error });
        });
  },
  
  async update(req, res) {
    const id = req.params.id_statut;
    Statut.update(req.body, {
      where: { id_statut: id },
    })
      .then((_) => {
        return Statut.findByPk(id).then((statut) => {
          if (statut === null) {
            const message =
              "La statut demandée n'existe pas.Réessayez avec un autre identifiant.";
            return res.status(404).json({ message });
          }

          const message = `La statut ${statut.lib_statut} a bien été modifié.`;
          res.json({ message, data: statut });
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
          "La statut n'a pas pu etre modifié.Réessayez dans quelques instant";
        res.status(500).json({ message, data: error });
      });
  },
  async delete(req, res) {
  try {
    const { id } = req.params;

    // Vérifier si la saison existe
    const status = await Statut.findByPk(id);
    if (!status) {
      return res.status(404).json({ message: "Status non trouvée." });
    }

    // Vérifier s'il existe des détails liés à cette saison
    const verify = await DisponibiliteProduit.findOne({
      where: { id_statut: id }
    });

    if (verify) {
      return res
        .status(409)
        .json({ message: "Impossible de supprimer : des données liées existent." });
    }

    // Supprimer la saison
    await status.destroy();

    res.json({ message: "Status supprimée avec succès." });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression." });
  }
},
async deleteDisponibilite(req, res) {
  try {
    const { disponibilite } = req.body;
    for (const item of disponibilite) {
      await DisponibiliteProduit.destroy({
        where: {
          id_statut: item.id_statut,
          id_produit: item.id_produit
        }
      });
    }

    return res.json({
      message: "Produit(s) retiré(s) avec succès.",
      data: disponibilite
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
};
