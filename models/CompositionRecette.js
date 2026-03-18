// const Boutique = require("./Boutique");

module.exports = (sequelize, DataTypes) => {
  const CompositionRecette = sequelize.define('CompositionRecette', {
    id_composition: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
      quantite: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: { msg: 'La quantite doit être un nombre décimal.' },
        min: 0
      }
    },

    id_recette: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Recette',
        key: 'id_recette'
      }
    },
    id_produit: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Produit',
        key: 'id_produit'
      }
    }
  }, {
    freezeTableName: true
  });

  return CompositionRecette;
};
