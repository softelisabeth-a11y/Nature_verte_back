module.exports = (sequelize, DataTypes) => {
  const VertFleurie = sequelize.define(
    "verts_fleuris",
    {
      id_fleuris: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isEmail: { msg: "Entrez un email valide" },
          notNull: { msg: "L'email est une propriété requise" },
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
      ifu: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "L'ifu ne peut pas etre vide." },
          notNull: { msg: "L'ifu est une propriété requise" },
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
    },
    {
      freezeTableName: true,
    }
  );

  return VertFleurie;
};
