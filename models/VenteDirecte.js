module.exports = (sequelize, DataTypes) => {
  const VenteDirecte = sequelize.define(
    "Vente_Directe",
    {
      id_vente: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      montant_total: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      date: {
        type: DataTypes.DATE,
        allowNull: false,
        validate: {
          notEmpty: { msg: "La date ne peut pas etre vide." },
          notNull: { msg: "La date est une propriété requise" },
        },
      },
     
    id_status_vente: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Status_vente_directe',
        key: 'id_status_vente'
      }
    },
    id_client: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Client',
        key: 'id_client'
      }
    }
    },
    {
      freezeTableName: true,
    }
  );

  return VenteDirecte;
};
