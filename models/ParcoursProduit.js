module.exports = (sequelize, DataTypes) => {
  const ParcoursProduit = sequelize.define(
    "Parcours_Produit",
    {
      id_parcours: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      titre: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Le titre ne peut pas etre vide." },
          notNull: { msg: "Le titre est une propriété requise" },
        },
      },
      desc: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "La description ne peut pas etre vide." },
          notNull: { msg: "La description est une propriété requise" },
        },
      },
      photo: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Veillez choisir une image." },
          notNull: { msg: "Veillez choisir une image." },
        },
      },
    },
    {
      freezeTableName: true,
    }
  );

  return ParcoursProduit;
};
