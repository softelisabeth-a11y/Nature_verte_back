module.exports = (sequelize, DataTypes) => {
  const DetailCmdeVfMeda = sequelize.define('DetailLivVfMeda', {
    id_detail_cmde_vfmeda: {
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

    id_liv_vfmedailles: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'LivraisonVfMedailles',
        key: 'id_liv_vfmedailles'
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

  return DetailCmdeVfMeda;
};
