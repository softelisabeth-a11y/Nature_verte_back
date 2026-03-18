module.exports = (sequelize, DataTypes) => {
  const Saison = sequelize.define(
    "Saison",
    {
      id_saison: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      lib_saison: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      date_debut: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notEmpty: { msg: "La date ne peut pas etre vide." },
          notNull: { msg: "La date est une propriété requise" },
        },
      },
      date_fin: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notEmpty: { msg: "La date ne peut pas etre vide." },
          notNull: { msg: "La date est une propriété requise" },
        },
      },
    },
    {
      freezeTableName: true,
    }
  );

  return Saison;
};
