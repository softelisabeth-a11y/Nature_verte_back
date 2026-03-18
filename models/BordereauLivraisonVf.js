module.exports = (sequelize, DataTypes) => {
  const BordereauLivraisonVf = sequelize.define('BordereauLivraisonVf', {
    id_bordereau_liv_vf: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    date_bordereau: {
      type: DataTypes.STRING,
      allowNull: false
    },

    id_liv_vfmedailles: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'LivraisonVfMedailles',
        key: 'id_liv_vfmedailles'
      }
    }
  }, {
    freezeTableName: true
  });

  return BordereauLivraisonVf;
};
