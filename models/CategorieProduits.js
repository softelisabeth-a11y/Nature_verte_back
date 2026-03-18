// models/CategorieProduit.js
module.exports = (sequelize, DataTypes) => {
  const CategorieProduit = sequelize.define('CategorieProduit', {
    id_cat: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    lib_cat: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        name: 'unique_lib_cat',
        msg: 'Cette catégorie existe déjà.'
      },
      validate: {
        notEmpty: { msg: 'Le libellé de la catégorie est requis.' },
        len: {
          args: [2, 100],
          msg: 'Le libellé doit contenir entre 2 et 100 caractères.'
        }
      }
    }
  },{
    freezeTableName: true
  });

  return CategorieProduit;
};
