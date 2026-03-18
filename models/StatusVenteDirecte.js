module.exports = (sequelize, DataTypes) => {
  const StatusVenteDirecte = sequelize.define(
    "Status_vente_directe",
    {
      id_status_vente: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      lib_status: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      freezeTableName: true,
    }
  );

  return StatusVenteDirecte;
};
