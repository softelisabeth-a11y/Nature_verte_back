module.exports = (sequelize, DataTypes) => {
  const Statut = sequelize.define(
    "Statut",
    {
      id_statut: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      lib_statut: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      freezeTableName: true,
    }
  );

  return Statut;
};
