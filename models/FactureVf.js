module.exports = (sequelize, DataTypes) => {
  const FactureVf = sequelize.define('FactureVf', {
    id_facture_vf: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    montant_facture: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: { msg: 'Le montant doit être un nombre décimal.' },
        min: 0
      }
    },
    date_facture: {
      type: DataTypes.STRING,
      allowNull: false
    },
     id_commande_medailles: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'CommandeMedailles',
        key: 'id_commande_medailles'
      }
    }
  }, {
    freezeTableName: true
  });

  return FactureVf;
};



