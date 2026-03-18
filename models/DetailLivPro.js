module.exports = (sequelize, DataTypes) => {
  const DetailLivPro = sequelize.define(
    "Detail_Liv_Pro",
    {
      id_detail_liv: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      quantite: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notEmpty: { msg: "La qte ne peut pas etre vide." },
          notNull: { msg: "La qte est une propriété requise" },
        },
      },
      id_livraison_pro: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      id_produit: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      freezeTableName: true,
    }
  );

  return DetailLivPro;
};
