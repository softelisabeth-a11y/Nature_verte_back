// models/CategorieProduit.js
module.exports = (sequelize, DataTypes) => {
  const Recette = sequelize.define('Recette', {
    id_recette: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    lib_recette: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        name: 'unique_lib_reccete',
        msg: 'Cette receete existe déjà.'
      },
      validate: {
        notEmpty: { msg: 'Le libellé de la recette est requis.' },
        len: {
          args: [2, 100],
          msg: 'Le libellé doit contenir entre 2 et 100 caractères.'
        }
      }
    }
  },{
    freezeTableName: true
  });

  return Recette;
};
