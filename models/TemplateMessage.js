module.exports = (sequelize, DataTypes) => {
    const TemplateMessage= sequelize.define(
      "TemplateMessage",
      {
        id_template: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        titre: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notEmpty: { msg: "Le titre ne peut pas etre vide." },
            notNull: { msg: "Le titre est une propriété requise" },
          },
        },
        contenu: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notEmpty: { msg: "Le contenu ne peut pas etre vide." },
            notNull: { msg: "Le contenu ne peut pas etre vide." },
          },
        },
        type: {
          type: DataTypes.STRING,
          allowNull: false,
          defaultValue: "EMAIL",
        validate: {
          isIn: {
            args: [["EMAIL", "SMS"]],
            msg: "Unité du type invalide.",
          },
        },
        },
        etape: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notEmpty: { msg: "L'etape ne peut pas etre vide." },
            notNull: { msg: "L'etape ne peut pas etre vide." },
    
          },
        },
      },
      {
        freezeTableName: true,
      }
    );
  
    return TemplateMessage;
  };
  