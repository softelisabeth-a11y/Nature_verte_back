module.exports = (sequelize, DataTypes) => {
  const Contact = sequelize.define(
    "Contact",
    {
      id_contact: {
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
          notEmpty: { msg: "Le prénom ne peut pas etre vide." },
          notNull: { msg: "Le prénom est une propriété requise" },
        },
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isEmail: { msg: "Entrez un email valide" },
          notNull: { msg: "L'email est une propriété requise" },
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
      sujet: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Le sujet ne peut pas etre vide." },
          notNull: { msg: "Le sujet est une propriété requise" },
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

  return Contact;
};
