module.exports = (sequelize, DataTypes) => {
  const LivraisonPro = sequelize.define(
    "Livraison_Pro",
    {
      id_livraison_pro: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      date: {
        type: DataTypes.DATE,
        allowNull: false,
        validate: {
          notEmpty: { msg: "La date ne peut pas etre vide." },
          notNull: { msg: "La date est une propriété requise" },
        },
      },
      id_commande_pro: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      freezeTableName: true,
    }
  );

  return LivraisonPro;
};
