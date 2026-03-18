// models/PhotoProduit.js
module.exports = (sequelize, DataTypes) => {
  const PhotoProduit = sequelize.define('Slide', {
    id_slide: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    
    image: {
      type: DataTypes.STRING,
      allowNull: false,
         validate: {
          notEmpty: { msg: "Veuillez renseigner la photo." },
          notNull: { msg: "Veuillez renseigner la photo." },
        },

    },
     page: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isIn: {
            args: [["index", "boutique"]],
            msg: "Unité de vente invalide.",
          },
        },
      }
  },
{
    freezeTableName: true
  });

  return PhotoProduit;
};
