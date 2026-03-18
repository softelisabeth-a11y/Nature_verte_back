module.exports = (sequelize, DataTypes) => {
  const Blog = sequelize.define(
    "Blog",
    {
      id_blog: {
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
      auteur: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "L'auteur ne peut pas etre vide." },
          notNull: { msg: "L'auteur est une propriété requise" },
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
      date_pub: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "La date ne peut pas etre vide." },
          notNull: { msg: "La date est une propriété requise" },
        },
      },
      photo_titre: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Veillez choisir une image." },
          notNull: { msg: "Veillez choisir une image." },
        },
      },
      id_cat: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      freezeTableName: true,
    }
  );

  return Blog;
};
