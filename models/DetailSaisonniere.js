module.exports = (sequelize, DataTypes) => {
  const DetailSaisonniere = sequelize.define(
    "Detail_Saisonniere",
    {
      id_detail_saison: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      id_saison: {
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

  return DetailSaisonniere;
};
