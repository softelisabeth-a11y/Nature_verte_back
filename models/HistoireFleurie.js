module.exports = (sequelize, DataTypes) => {
  const HistoireFleurie = sequelize.define(
    "Historique_vf",
    {
      id_histoire: {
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
      date: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "La date ne peut pas etre vide." },
          notNull: { msg: "La date est une propriété requise" },
        },
      },
      photo: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Veuillez choisir une image." },
          notNull: { msg: "Veuillez choisir une image." },
        },
      },
    },
    {
      freezeTableName: true,
    }
  );

  return HistoireFleurie;
};
