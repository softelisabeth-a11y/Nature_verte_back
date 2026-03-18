module.exports = (sequelize, DataTypes) => {
  const LivraisonVfMeda = sequelize.define('LivraisonVfMedailles', {
    id_liv_vfmedailles: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    date_livraison: {
      type: DataTypes.STRING,
      allowNull: false
    },
    statut: {
      type: DataTypes.ENUM('en cours', 'livrée', 'annulée'),
      defaultValue: 'en cours'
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

  return LivraisonVfMeda;
};
