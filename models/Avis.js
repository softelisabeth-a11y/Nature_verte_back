module.exports = (sequelize, DataTypes) => {
  const Avis = sequelize.define(
    "Avis",
    {
      id_avis: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nom: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Le nom ne peut pas etre vide." },
          notNull: { msg: "Le nom est une propriété requise" },
        },
      },
      prenom: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Le nom ne peut pas etre vide." },
          notNull: { msg: "Le prénom est une propriété requise" },
        },
      },
      adresse: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "L'adresse ne peut pas etre vide." },
          notNull: { msg: "L'adresse est une propriété requise" },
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
      tel: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Le numéro de téléphone est requis",
          },
          len: {
            args: [10, 10],
            msg: "Votre numéro doit contenir exactement 10 chiffres",
          },
          isNumeric: {
            msg: "Le numéro ne doit contenir que des chiffres",
          },
        },
      },
       etat: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    },
    {
      freezeTableName: true,
    }
  );

  return Avis;
};
