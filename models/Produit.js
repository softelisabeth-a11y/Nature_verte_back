// models/Produit.js
module.exports = (sequelize, DataTypes) => {
  const Produit = sequelize.define(
    "Produit",
    {
      id_produit: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      lib_produit: {
        type: DataTypes.STRING,
        allowNull: false,
      },
       desc: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      unite_vente: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "kg",
        validate: {
          isIn: {
            args: [["Kg", "Botte", "Unité", "Litre"]],
            msg: "Unité de vente invalide.",
          },
        },
      },
      grammage: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      quantite_grammage: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0 ,
      },
      origine: {
        type: DataTypes.ENUM("verts_fleuris", "marché", "medailles"),
        allowNull: false,
      },
      id_cat: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "CategorieProduit",
          key: "id_cat",
        },
      },
    },
    {
      freezeTableName: true,
    }
  );

  return Produit;
};
