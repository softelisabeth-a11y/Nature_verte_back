module.exports = (sequelize, DataTypes) => {
  const DisponibiliteProduit = sequelize.define(
    "Disponibilite_Produit",
    {
      id_dispo_pro: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      id_statut: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      id_produit: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      freezeTableName: true,
    }
  );

  return DisponibiliteProduit;
};
