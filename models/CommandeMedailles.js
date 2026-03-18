module.exports = (sequelize, DataTypes) => {
  const CommandeMeda = sequelize.define('CommandeMedailles', {
    id_commande_medailles: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    reference: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: 'Cette référence de commande existe déjà.'
      }
    },
    date_commande: {
      type: DataTypes.STRING,
      allowNull: false
    },
    statut: {
      type: DataTypes.ENUM('en cours', 'éffective', 'annulée'),
      defaultValue: 'en cours'
    },
    id_boutique: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Boutique',
        key: 'id_boutique'
      }
    }
  }, {
    freezeTableName: true
  });

  return CommandeMeda;
};
