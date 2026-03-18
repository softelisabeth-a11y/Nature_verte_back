module.exports = (sequelize, DataTypes) => {
  const Equipe = sequelize.define(
    "Equipe",
    {
      id_employe: {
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
          notEmpty: { msg: "Le prenom ne peut pas etre vide." },
          notNull: { msg: "Le prenom est une propriété requise" },
        },
      },
      fonction: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "La fonction ne peut pas etre vide." },
          notNull: { msg: "La fonction est une propriété requise" },
        },
      },
      photo: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "La photo ne peut pas etre vide." },
          notNull: { msg: "La photo est une propriété requise" },
        },
      },
       etat: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
      // lien_face: {
      //   type: DataTypes.STRING,
      //   allowNull: false,
      //   validate: {
      //     notEmpty: { msg: "Veuillez renseigner le lien faceBook." },
      //     notNull: { msg: "Veuillez renseigner le lien faceBook." },
      //   },
      // },
      // lien_insta: {
      //   type: DataTypes.STRING,
      //   allowNull: false,
      //   validate: {
      //     notEmpty: { msg: "Veuillez renseigner le lien instagram." },
      //     notNull: { msg: "Veuillez renseigner le lien instagram." },
      //   },
      // },
      // email: {
      //   type: DataTypes.STRING,
      //   allowNull: false,
      //   validate: {
      //     notEmpty: { msg: "Veuillez renseigner l'email" },
      //     notNull: { msg: "Veuillez renseigner l'eamil" },
      //   },
      // },
    },
    {
      freezeTableName: true,
    }
  );

  return Equipe;
};
