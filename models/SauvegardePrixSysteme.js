module.exports = (sequelize, DataTypes) => {
  const PrixSysteme = sequelize.define('SauvegardePrixSysteme', {
    id_sauv_prixSysteme: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
     date_sauvegarde: {
      type: DataTypes.STRING,
      allowNull: false
    },
     date_prix: {
      type: DataTypes.STRING,
      allowNull: false
    },
      prix: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: { msg: 'La quantite doit être un nombre décimal.' },
        min: 0
      }
    },

    id_prixSysteme: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'PrixSysteme',
        key: 'id_prixSysteme'
      }
    },
  }, {
    freezeTableName: true
  });

  return PrixSysteme;
};
