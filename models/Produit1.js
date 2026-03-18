module.exports = (sequelize, DataTypes) => {
  const Produit1 = sequelize.define(
    "Produit1",
    {
      id_produit: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nom: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Le nom du produit ne peut pas etre vide." },
          notNull: { msg: "Le nom du produit est une propriété requise" },
        },
      },
      origine: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "L'origine du produit ne peut pas etre vide." },
          notNull: { msg: "L'origine du produit est une propriété requise" },
        },
      },
      transforme: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Cette propriété requise",
          },
        },
      },
    },
    {
      freezeTableName: true,
    }
  );

  return Produit1;
};
