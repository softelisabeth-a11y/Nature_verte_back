// models/PhotoProduit.js
module.exports = (sequelize, DataTypes) => {
  const PhotoProduit = sequelize.define('Video', {
    id_video: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    
    video: {
      type: DataTypes.STRING,
      allowNull: false,
         validate: {
          notEmpty: { msg: "Veuillez renseigner la video." },
          notNull: { msg: "Veuillez renseigner la video." },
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
