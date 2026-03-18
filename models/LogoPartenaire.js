// models/Produit.js
module.exports = (sequelize, DataTypes) => {
  const LogoPartenaire = sequelize.define(
    "Logo_partenaire",
    {
      id_logo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      libelle: {
        type: DataTypes.STRING,
        allowNull: false,
      validate: {
          notEmpty: { msg: "Le libelle peut pas etre vide." },
          notNull: { msg: "Le libelle une propriété requise" },
        },
      },
      image: {
        type: DataTypes.STRING,
        allowNull: false,
      validate: {
          notEmpty: { msg: "L'image ne peut pas etre vide." },
          notNull: { msg: "L'image est une propriété requise" },
        },
      },
        etat: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    },
    {
      freezeTableName: true,
    }
  );

  return LogoPartenaire;
};
