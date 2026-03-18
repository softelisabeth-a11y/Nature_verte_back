// models/PhotoProduit.js
module.exports = (sequelize, DataTypes) => {
  const PhotoProduit = sequelize.define('PhotoProduit', {
    id_photo: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    chemin: {
      type: DataTypes.STRING,
      allowNull: false
    },
    id_produit: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Produit',
        key: 'id_produit'
      }
    }
  },
{
    freezeTableName: true
  });

  return PhotoProduit;
};
