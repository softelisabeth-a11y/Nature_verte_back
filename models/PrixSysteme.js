module.exports = (sequelize, DataTypes) => {
  const PrixSysteme = sequelize.define('PrixSysteme', {
    id_prixSysteme: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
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
   change_prix: {
  type: DataTypes.BOOLEAN,
  allowNull: false,
  defaultValue: false,
},

    id_client_pro: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'Client_Pro',
        key: 'id_client_pro'
      }
    },
    id_user: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id_user'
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

  return PrixSysteme;
};
