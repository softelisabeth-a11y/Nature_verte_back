const Boutique = require("./Boutique");

module.exports = (sequelize, DataTypes) => {
  const RejetBoutique = sequelize.define('RejetBoutique', {
    id_rejet: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
     date_rejet: {
      type: DataTypes.STRING,
      allowNull: false
    },
      quantite: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: { msg: 'La quantite doit être un nombre décimal.' },
        min: 0
      }
    },

    id_boutique: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Boutique',
        key: 'id_boutique'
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

  return RejetBoutique;
};
