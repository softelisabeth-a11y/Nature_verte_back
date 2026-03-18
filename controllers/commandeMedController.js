const { v4: uuidv4 } = require("uuid");

const {
  sequelize,
  CommandeMedailles,
  DetailCmdeVfMeda,
  LivraisonVfMedailles,
  DetailLivVfMeda,
  Produit,
  Boutique,
} = require("../models");
const { Op } = require("sequelize");

const { ValidationError, UniqueConstraintError } = require("sequelize");
const { validationResult } = require("express-validator");

module.exports = {
  // Créer un Boutique
  
  async read_liste(req, res) {
    const { id_boutique,statut, date, date_debut, date_fin } = req.query;

    const whereClause = {};

    if (id_boutique) whereClause.id_boutique = id_boutique;

    if (statut) whereClause.statut = statut;

    if (date) {
      whereClause.date_commande = date;
    }

    if (date_debut && date_fin) {
      whereClause.date_commande = {
        [Op.between]: [date_debut, date_fin],
      };
    } else if (date_debut) {
      whereClause.date_commande = {
        [Op.gte]: date_debut,
      };
    } else if (date_fin) {
      whereClause.date_commande = {
        [Op.lte]: date_fin,
      };
    }

    try {
      const commandes = await CommandeMedailles.findAll({
  where: whereClause,
  include: [
    {
      model: Produit,
      where: { origine: "verts_fleuris" },
      through: {
        model: DetailCmdeVfMeda,
        attributes: ["quantite"],
      },
      attributes: ["id_produit", "lib_produit", "origine"],
    },
    {
      model: Boutique,
      attributes: ["id_boutique", "nom", "telephone"],
    },
    {
      model: LivraisonVfMedailles,
      include: [
        {
          model: DetailLivVfMeda,
        },
      ],
    },
  ],
  order: [["date_commande", "DESC"]],
});
      


if (commandes.length === 0 ) {
   return res.status(404).json({ message: "Aucune commande trouvée." });
 }

return res.status(200).json(commandes);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Erreur lors de la récupération des commandes.",
        error,
      });
    }
  },
  async read(req, res) {
    const { id_boutique,statut, date, date_debut, date_fin } = req.query;

    const whereClause = {};

    if (id_boutique) whereClause.id_boutique = id_boutique;

    if (statut) whereClause.statut = statut;

    if (date) {
      whereClause.date_commande = date;
    }

    if (date_debut && date_fin) {
      whereClause.date_commande = {
        [Op.between]: [date_debut, date_fin],
      };
    } else if (date_debut) {
      whereClause.date_commande = {
        [Op.gte]: date_debut,
      };
    } else if (date_fin) {
      whereClause.date_commande = {
        [Op.lte]: date_fin,
      };
    }

    try {
      const commandes = await CommandeMedailles.findAll({
  where: whereClause,
  include: [
    {
      model: Produit,
      where: { origine: "verts_fleuris" },
      through: {
        model: DetailCmdeVfMeda,
        attributes: ["quantite"],
      },
      attributes: ["id_produit", "lib_produit", "origine"],
    },
    {
      model: Boutique,
      attributes: ["id_boutique", "nom", "telephone"],
    },
    {
      model: LivraisonVfMedailles,
      include: [
        {
          model: DetailLivVfMeda,
        },
      ],
    },
  ],
  order: [["date_commande", "DESC"]],
});
      const commandes2 = await CommandeMedailles.findAll({
  where: whereClause,
  include: [
    {
      model: Produit,
      where: {  origine: {
            [Op.or]: ["medailles", "marché"]
          }},
      through: {
        model: DetailCmdeVfMeda,
        attributes: ["quantite"],
      },
      attributes: ["id_produit", "lib_produit", "origine"],
    },
    {
      model: Boutique,
      attributes: ["id_boutique", "nom", "telephone"],
    },
    {
      model: LivraisonVfMedailles,
      include: [
        {
          model: DetailLivVfMeda,
        },
      ],
    },
  ],
  order: [["date_commande", "DESC"]],
});


if (commandes.length === 0 && commandes2.length === 0) {
   return res.status(404).json({ message: "Aucune commande trouvée." });
 }

return res.status(200).json({ vf : commandes, meda : commandes2 });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Erreur lors de la récupération des commandes.",
        error,
      });
    }
  },
  async read_type(req, res) {
    const { id_boutique,statut, date, date_debut, date_fin } = req.query;

    const whereClause = {};

    if (id_boutique) whereClause.id_boutique = id_boutique;

    if (statut) whereClause.statut = statut;

    if (date) {
      whereClause.date_commande = date;
    }

    if (date_debut && date_fin) {
      whereClause.date_commande = {
        [Op.between]: [date_debut, date_fin],
      };
    } else if (date_debut) {
      whereClause.date_commande = {
        [Op.gte]: date_debut,
      };
    } else if (date_fin) {
      whereClause.date_commande = {
        [Op.lte]: date_fin,
      };
    }

    try {
      const commandes = await CommandeMedailles.findAll({
  where: whereClause,
  include: [
    {
      model: Produit,
      where: { origine: "verts_fleuris" },
      through: {
        model: DetailCmdeVfMeda,
        attributes: ["quantite"],
      },
      attributes: ["id_produit", "lib_produit", "origine"],
    },
    {
      model: Boutique,
      attributes: ["id_boutique", "nom", "telephone"],
    },
    {
      model: LivraisonVfMedailles,
      include: [
        {
          model: DetailLivVfMeda,
        },
      ],
    },
  ],
  order: [["date_commande", "DESC"]],
});
      const commandes2 = await CommandeMedailles.findAll({
  where: whereClause,
  include: [
    {
      model: Produit,
      where: {  origine: {
            [Op.or]: ["medailles", "marché"]
          }},
      through: {
        model: DetailCmdeVfMeda,
        attributes: ["quantite"],
      },
      attributes: ["id_produit", "lib_produit", "origine"],
    },
    {
      model: Boutique,
      attributes: ["id_boutique", "nom", "telephone"],
    },
    {
      model: LivraisonVfMedailles,
      include: [
        {
          model: DetailLivVfMeda,
        },
      ],
    },
  ],
  order: [["date_commande", "DESC"]],
});


if (commandes.length === 0 && commandes2.length === 0) {
   return res.status(404).json({ message: "Aucune commande trouvée." });
 }

return res.status(200).json({ vf : commandes, meda : commandes2 });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Erreur lors de la récupération des commandes.",
        error,
      });
    }
  },

  async create(req, res) {
    try {
      const produits = req.body.produit;

      if (!Array.isArray(produits) || produits.length === 0) {
        return res
          .status(400)
          .json({ message: "Aucun produit fourni pour la commande." });
      }

      const commande = await CommandeMedailles.create({
        reference: `ref-${uuidv4()}`, // ← Référence 100% unique
        date_commande: new Date().getTime(),
        id_boutique: req.body.id_boutique,
      });

      for (const produit of produits) {
        await DetailCmdeVfMeda.create({
          id_commande_medailles: commande.id_commande_medailles,
          id_produit: produit.id_produit,
          quantite: produit.quantite,
        });
      }

      return res.status(201).json({
        message: "Commande enregistrée avec succès.",
        commande,
      });
    } catch (error) {
      if (
        error instanceof ValidationError ||
        error instanceof UniqueConstraintError
      ) {
        return res.status(400).json({
          message: error.message,
          data: error.errors?.map((e) => e.message),
        });
      }

      return res.status(500).json({
        message: "Une erreur est survenue, veuillez réessayer plus tard.",
        data: error,
      });
    }
  },

  // Récupérer commandes par ID
  async readOne(req, res) {
    try {
      const commandes = await CommandeMedailles.findByPk(req.params.id);
      if (!commandes)
        return res.status(404).json({ message: "commandes1 introuvable." });
      res.json(commandes);
    } catch (err) {
      res.status(500).json({ message: "Erreur serveur." });
    }
  },

  async statistiquePro(req, res) {
  try {
    // LivraisonVfMedailles
 
    // const boutiques = await Boutique.findAll();
    const boutiques = await Boutique.findAll({
      include: [
        {
          model: CommandeMedailles,
          include: [
            {
              model: LivraisonVfMedailles,
                 include: [
            {
              model: DetailLivVfMeda,
                include: [
            {
              model: Produit
            },
          ]
            },
          ]
            },
          ],
        },
      ],
    });

    if (boutiques.length === 0) {
      return res.status(404).json({ message: "Aucune boutique trouvée." });
    }
    function buildTableauLivraisons(data) {
  return data.map((boutique) => {
    const repartitionMap = {};

    boutique.CommandeMedailles?.forEach((commande) => {
      commande.LivraisonVfMedailles?.forEach((livraison) => {
        const dateLiv = livraison.date_livraison;

        if (!repartitionMap[dateLiv]) {
          repartitionMap[dateLiv] = {
            date_liv: dateLiv,
            produits: [],
          };
        }

        livraison.DetailLivVfMedas?.forEach((detail) => {
          repartitionMap[dateLiv].produits.push({
            lib_prod: detail.Produit?.lib_produit,
            quantite_livre: detail.quantite,
          });
        });
      });
    });

    return {
      lib: boutique.nom,
      repartition: Object.values(repartitionMap),
    };
  });
}

function buildProduitsParBoutique(data) {
  return data.map((boutique) => {
    const produitsMap = {};

    boutique.CommandeMedailles?.forEach((commande) => {
      commande.LivraisonVfMedailles?.forEach((livraison) => {
        livraison.DetailLivVfMedas?.forEach((detail) => {
          const libProduit = detail.Produit?.lib_produit;

          if (!produitsMap[libProduit]) {
            produitsMap[libProduit] = 0;
          }

          produitsMap[libProduit] += detail.quantite;
        });
      });
    });

    return {
      lib: boutique.nom,
      produits: Object.entries(produitsMap).map(
        ([lib, quantite]) => ({
          lib,
          quantite,
        })
      ),
    };
  });
}

  const resultat = buildTableauLivraisons(boutiques);
  const tableauFinal = buildProduitsParBoutique(boutiques);

    res.json({  repartition_livraisons: resultat, produits_par_boutique: tableauFinal  });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur." });
  }
}
,

  // Modifier un Boutique
  async update(req, res) {
    try {
      const commandes = await CommandeMedailles.findByPk(req.params.id_commande_medailles);
      if (!commandes)
        return res.status(404).json({ message: "commandes2 introuvable." });

if (req.body.statut == 'éffective') {

  const livraison = await LivraisonVfMedailles.create({
        date_livraison: new Date().getTime(), // ← Référence 100% unique
        statut: "livrée" ,
        id_commande_medailles: req.params.id_commande_medailles,
      });

   for (const produit of req.body.quantite) {
        await DetailLivVfMeda.create({
          id_liv_vfmedailles: livraison.id_liv_vfmedailles,
          id_produit: produit.id_produit,
          quantite: produit.quantite,
        });
      }
}
  
      await commandes.update(
        { statut: req.body.statut, },
        { where: { id_commande_medailles: req.params.id_commande_medailles } }
      );

      res.json(commandes);
    } catch (err) {
      if (err.name === "SequelizeValidationError") {
        return res
          .status(400)
          .json({ erreurs: err.errors.map((e) => e.message) });
      }
      res.status(500).json({ message: "Erreur lors de la mise à jour." });
    }
  },

  // Supprimer un commandes
  async delete(req, res) {
    try {
      const commandes = await CommandeMedailles.findByPk(req.params.id);
      if (!commandes)
        return res.status(404).json({ message: "commandes3 introuvable." });

      await commandes.destroy();
      res.json({ message: "Boutique supprimé." });
    } catch (err) {
      res.status(500).json({ message: "Erreur lors de la suppression." });
    }
  },
};
