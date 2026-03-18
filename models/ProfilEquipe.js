// models/Produit.js
module.exports = (sequelize, DataTypes) => {
  const ProfilEquipe = sequelize.define(
    "Profil_equipe",
    {
      id_profil_equipe: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      image: {
        type: DataTypes.STRING,
        allowNull: false,
      validate: {
          notEmpty: { msg: "L'image ne peut pas etre vide." },
          notNull: { msg: "L'image est une propriété requise" },
        },
      },
    },
    {
      freezeTableName: true,
    }
  );

  return ProfilEquipe;
};
