module.exports = (sequelize, DataTypes) => {
  const DetailVente = sequelize.define(
    "Detail_Vente",
    {
      id_detail_vente: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      quantite: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
          notEmpty: { msg: "La qte ne peut pas etre vide." },
          notNull: { msg: "La qte est une propriété requise" },
        },
      },
      quantite_livre: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        // validate: {
        //   notEmpty: { msg: "La qte ne peut pas etre vide." },
        //   notNull: { msg: "La qte est une propriété requise" },
        // },
      },
      id_vente: {
        type: DataTypes.INTEGER,
        allowNull: true,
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

  return DetailVente;
};
