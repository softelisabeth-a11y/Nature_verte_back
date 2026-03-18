module.exports = (sequelize, DataTypes) => {
  const CategorieBlog = sequelize.define(
    "Categorie_Blog",
    {
      id_cat: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      lib_cat: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      freezeTableName: true,
    }
  );

  return CategorieBlog;
};
