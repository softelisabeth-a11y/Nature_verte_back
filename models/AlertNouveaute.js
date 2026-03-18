module.exports = (sequelize, DataTypes) => {
  const AlertNouveaute = sequelize.define(
    "Alert_Nouveaute",
    {
      id_alert_nouv: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isEmail: { msg: "Entrez un email valide" },
          notNull: { msg: "L'email est une propriété requise" },
        },
      },
       contact: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notNull: {
              msg: "Le numéro de contact est requis",
            },
            isNumeric: {
              msg: "Le numéro ne doit contenir que des chiffres",
            },
          },
        },
       etat: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    },
    {
      freezeTableName: true,
    }
  );

  return AlertNouveaute;
};
