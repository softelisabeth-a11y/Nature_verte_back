// models/index.js

require("dotenv").config();
const { Sequelize, DataTypes } = require("sequelize");

// Créer l'instance Sequelize
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT,
    logging: false,
  }
);

// Initialiser les modèles
const Partenaire = require("./Partenaire")(sequelize, DataTypes);
const Users = require("./Users")(sequelize, DataTypes);
const ClientPro = require("./ClientPro")(sequelize, DataTypes);
const CommandePro = require("./CommandePro")(sequelize, DataTypes);
const Produit1 = require("./Produit1")(sequelize, DataTypes);
const DetailComPro = require("./DetailComPro")(sequelize, DataTypes);
const LivraisonPro = require("./LivraisonPro")(sequelize, DataTypes);
const DetailLivPro = require("./DetailLivPro")(sequelize, DataTypes);
const Client = require("./Client")(sequelize, DataTypes);
const DetailVente = require("./DetailVente")(sequelize, DataTypes);
const VenteDirecte = require("./VenteDirecte")(sequelize, DataTypes);
const Boutique = require("./Boutique")(sequelize, DataTypes);
const CommandeMedailles = require("./CommandeMedailles")(sequelize, DataTypes);
const LivraisonVfMedailles = require("./LivraisonVfMedailles")(sequelize,DataTypes);
const FactureVf = require("./FactureVf")(sequelize, DataTypes);
const BordereauLivraisonVf = require("./BordereauLivraisonVf")(sequelize,DataTypes);
const CategorieProduit = require("./CategorieProduits")(sequelize, DataTypes);
const Produit = require("./Produit")(sequelize, DataTypes);
const PhotoProduit = require("./PhotoProduit")(sequelize, DataTypes);
const DetailCmdeVfMeda = require("./DetailCmdeVfMeda")(sequelize, DataTypes);
const DetailLivVfMeda = require("./DetailLivVfMeda")(sequelize, DataTypes);
const RejetBoutique = require("./RejetBoutique")(sequelize, DataTypes);
const PrixSysteme = require("./PrixSysteme")(sequelize, DataTypes);
const SauvegardePrixSysteme = require("./SauvegardePrixSysteme")(sequelize,DataTypes);
const DisponibiliteProduit = require("./DisponibiliteProduit")(sequelize, DataTypes);
const Statut = require("./Statut")(sequelize, DataTypes);
const DetailSaisonniere = require("./DetailSaisonniere")(sequelize, DataTypes);
const Saison = require("./Saison")(sequelize, DataTypes);
const Avis = require("./Avis")(sequelize, DataTypes);
const AlertNouveaute = require("./AlertNouveaute")(sequelize, DataTypes);
const HistoireFleurie = require("./HistoireFleurie")(sequelize, DataTypes);
const Mission = require("./Mission")(sequelize, DataTypes);
const Equipe = require("./Equipe")(sequelize, DataTypes);
const ParcoursProduit = require("./ParcoursProduit")(sequelize, DataTypes);
const CategorieBlog = require("./CategorieBlog")(sequelize, DataTypes);
const Blog = require("./Blog")(sequelize, DataTypes);
const PhotoBlog = require("./PhotoBlog")(sequelize, DataTypes);
const Contact = require("./Contact")(sequelize, DataTypes);
const VertsFleuris = require("./VertsFleuris")(sequelize, DataTypes);
const Slide = require("./Slide")(sequelize, DataTypes);
const Video = require("./Video")(sequelize, DataTypes);
const Recette = require("./Recette")(sequelize, DataTypes);
const CompositionRecette = require("./CompositionRecette")(sequelize, DataTypes);
const StatusVenteDirecte = require("./StatusVenteDirecte")(sequelize, DataTypes);
const TemplateMessage = require("./TemplateMessage")(sequelize, DataTypes);
const LogoPartenaire = require("./LogoPartenaire")(sequelize, DataTypes);
const ProfilEquipe = require("./ProfilEquipe")(sequelize, DataTypes);

// === ASSOCIATIONS ===

// Partenaire → Boutiques
Partenaire.hasMany(Boutique, { foreignKey: "id_partenaire" });
Boutique.belongsTo(Partenaire, { foreignKey: "id_partenaire" });

// Boutique → Commandesoç
Boutique.hasMany(CommandeMedailles, { foreignKey: "id_boutique" });
CommandeMedailles.belongsTo(Boutique, { foreignKey: "id_boutique" });

// commandeMedailles → LivraisonVfMedailles
CommandeMedailles.hasMany(LivraisonVfMedailles, {
  foreignKey: "id_commande_medailles",
});
CommandeMedailles.belongsTo(LivraisonVfMedailles, {
  foreignKey: "id_commande_medailles",
});

// commandeMedailles → FactureVf
CommandeMedailles.hasMany(FactureVf, { foreignKey: "id_commande_medailles" });
FactureVf.belongsTo(CommandeMedailles, { foreignKey: "id_commande_medailles" });

// LivraisonVfMedailles → BordereauLivraisonVf
LivraisonVfMedailles.hasMany(BordereauLivraisonVf, {
  foreignKey: "id_liv_vfmedailles",
});
BordereauLivraisonVf.belongsTo(LivraisonVfMedailles, {
  foreignKey: "id_liv_vfmedailles",
});

// CategorieProduit → Produit
CategorieProduit.hasMany(Produit, { foreignKey: "id_cat" });
Produit.belongsTo(CategorieProduit, { foreignKey: "id_cat" });

// Produit →  PhotoProduit
Produit.hasMany(PhotoProduit, { foreignKey: "id_produit" });
PhotoProduit.belongsTo(Produit, { foreignKey: "id_produit" });

// Produit →  DetailCmdeVfMeda
Produit.hasMany(DetailCmdeVfMeda, { foreignKey: "id_produit" });
DetailCmdeVfMeda.belongsTo(Produit, { foreignKey: "id_produit" });

// CommandeMedailles →  DetailCmdeVfMeda
CommandeMedailles.hasMany(DetailCmdeVfMeda, {
  foreignKey: "id_commande_medailles",
});
DetailCmdeVfMeda.belongsTo(CommandeMedailles, {
  foreignKey: "id_commande_medailles",
});

CommandeMedailles.belongsToMany(Produit, {
  through: DetailCmdeVfMeda,
  foreignKey: "id_commande_medailles",
  otherKey: "id_produit",
});

Produit.belongsToMany(CommandeMedailles, {
  through: DetailCmdeVfMeda,
  foreignKey: "id_produit",
  otherKey: "id_commande_medailles",
});

// CommandeMedailles →  DetailLivVfMeda
LivraisonVfMedailles.hasMany(DetailLivVfMeda, {
  foreignKey: "id_liv_vfmedailles",
});
DetailLivVfMeda.belongsTo(LivraisonVfMedailles, {
  foreignKey: "id_liv_vfmedailles",
});

LivraisonVfMedailles.belongsToMany(Produit, {
  through: DetailLivVfMeda,
  foreignKey: "id_liv_vfmedailles",
  otherKey: "id_produit",
});

Produit.belongsToMany(LivraisonVfMedailles, {
  through: DetailLivVfMeda,
  foreignKey: "id_produit",
  otherKey: "id_liv_vfmedailles",
});

// Produit →  DetailCmdeVfMeda
Produit.hasMany(DetailLivVfMeda, { foreignKey: "id_produit" });
DetailLivVfMeda.belongsTo(Produit, { foreignKey: "id_produit" });

// Produit →  RejetBoutique
Produit.hasMany(RejetBoutique, { foreignKey: "id_produit" });
RejetBoutique.belongsTo(Produit, { foreignKey: "id_produit" });

// Boutique →  RejetBoutique
Boutique.hasMany(RejetBoutique, { foreignKey: "id_boutique" });
RejetBoutique.belongsTo(Boutique, { foreignKey: "id_boutique" });

// Produit →  PrixSysteme
Produit.hasMany(PrixSysteme, { foreignKey: "id_produit" });
PrixSysteme.belongsTo(Produit, { foreignKey: "id_produit" });

// Users →  PrixSysteme
Users.hasMany(PrixSysteme, { foreignKey: "id_user" });
PrixSysteme.belongsTo(Users, { foreignKey: "id_user" });

// PrixSysteme → SauvegardePrixSysteme
PrixSysteme.hasMany(SauvegardePrixSysteme, { foreignKey: "id_prixSysteme" });
SauvegardePrixSysteme.belongsTo(PrixSysteme, { foreignKey: "id_prixSysteme" });

//RElation client professionnel et commande
ClientPro.hasMany(CommandePro, {
  foreignKey: "id_client_pro",
});
CommandePro.belongsTo(ClientPro, {
  foreignKey: "id_client_pro",
});

//Relation commande pro et produit
CommandePro.belongsToMany(Produit1, {
  through: DetailComPro,
  foreignKey: "id_commande_pro",
  otherKey: "id_produit",
});

Produit1.belongsToMany(CommandePro, {
  through: DetailComPro,
  foreignKey: "id_produit",
  otherKey: "id_commande_pro",
});

//Relation commande pro et livraison pro
CommandePro.hasMany(LivraisonPro, {
  foreignKey: "id_commande_pro",
});
LivraisonPro.belongsTo(CommandePro, {
  foreignKey: "id_commande_pro",
});

//Relation livraison pro et produit
LivraisonPro.belongsToMany(Produit1, {
  through: DetailLivPro,
  foreignKey: "id_livraison_pro",
  otherKey: "id_produit",
});

Produit1.belongsToMany(LivraisonPro, {
  through: DetailLivPro,
  foreignKey: "id_produit",
  otherKey: "id_livraison_pro",
});

// les relations de la vente directe
Client.hasMany(VenteDirecte, {
  foreignKey: "id_client",
});
VenteDirecte.belongsTo(Client, {
  foreignKey: "id_client",
});

VenteDirecte.belongsToMany(Produit, {
  through: DetailVente,
  foreignKey: "id_vente",
  otherKey: "id_produit",
});

Produit.belongsToMany(VenteDirecte, {
  through: DetailVente,
  foreignKey: "id_produit",
  otherKey: "id_vente",
});

Statut.belongsToMany(Produit, {
  through: DisponibiliteProduit,
  foreignKey: "id_statut",
  otherKey: "id_produit",
});

DisponibiliteProduit.belongsTo(Produit, { foreignKey: 'id_produit' });
DisponibiliteProduit.belongsTo(Statut, { foreignKey: 'id_statut' });

Produit.belongsToMany(Statut, {
  through: DisponibiliteProduit,
  foreignKey: "id_produit",
  otherKey: "id_statut",
});

Saison.belongsToMany(Produit, {
  through: DetailSaisonniere,
  foreignKey: "id_saison",
  otherKey: "id_produit",
});

Produit.belongsToMany(Saison, {
  through: DetailSaisonniere,
  foreignKey: "id_produit",
  otherKey: "id_saison",
});

CategorieBlog.hasMany(Blog, {
foreignKey: "id_cat"});
Blog.belongsTo(CategorieBlog, {
  foreignKey: "id_cat",
});

Blog.hasMany(PhotoBlog, {
  foreignKey: "id_blog",
});
PhotoBlog.belongsTo(Blog, {
  foreignKey: "id_blog",
});
Produit.belongsToMany(Recette, { through: "CompositionRecette", foreignKey: "id_produit" });
Recette.belongsToMany(Produit, { through: "CompositionRecette", foreignKey: "id_recette" });

Recette.hasMany(CompositionRecette, {
foreignKey: "id_recette"});
CompositionRecette.belongsTo(Recette, {
  foreignKey: "id_recette",
});

Produit.hasMany(CompositionRecette, {
foreignKey: "id_produit"});
CompositionRecette.belongsTo(Produit, {
  foreignKey: "id_produit",
});

StatusVenteDirecte.hasMany(VenteDirecte, {
foreignKey: "id_status_vente"});
VenteDirecte.belongsTo(StatusVenteDirecte, {
  foreignKey: "id_status_vente",
});



// Exporter l’instance et les modèles
module.exports = {
  sequelize,
  Sequelize,
  Partenaire,
  Users,
  Client,
  ClientPro,
  CommandePro,
  DetailVente,
  VenteDirecte,
  Produit1,
  DetailComPro,
  LivraisonPro,
  DetailLivPro,
  Boutique,
  CommandeMedailles,
  LivraisonVfMedailles,
  FactureVf,
  BordereauLivraisonVf,
  CategorieProduit,
  Produit,
  PhotoProduit,
  DetailCmdeVfMeda,
  DetailLivVfMeda,
  RejetBoutique,
  PrixSysteme,
  SauvegardePrixSysteme,
  DisponibiliteProduit,
  Statut,
  DetailSaisonniere,
  Saison,
  Avis,
  AlertNouveaute,
  HistoireFleurie,
  Mission,
  Equipe,
  ParcoursProduit,
  CategorieBlog,
  Blog,
  PhotoBlog,
  Contact,
  VertsFleuris,
  Slide,
  Video,
  Recette,
  CompositionRecette,
  StatusVenteDirecte,
  TemplateMessage,
  LogoPartenaire,
  ProfilEquipe,
};
