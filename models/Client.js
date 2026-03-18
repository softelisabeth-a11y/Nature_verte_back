module.exports = (sequelize, DataTypes) => {
    const Client= sequelize.define(
      "Client",
      {
        id_client: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        nom: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notEmpty: { msg: "Le nom ne peut pas etre vide." },
            notNull: { msg: "Le nom est une propriété requise" },
          },
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            isEmail: { msg: "Entrez un email valide" },
            notNull: { msg: "L'email est une propriété requise" },
          },
        },
        password: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notNull: {
              msg: "Le mot de passe est une propriété requise",
            },
            // len: {
            //   args: [5, 10],
            //   msg: "La taille du mot de passe doit être comprise entre 5 et 10 caractères",
            // },
          },
        },
        contact: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notNull: {
              msg: "Le numéro de contact est requis",
            },
            // len: {
            //   args: [10, 10],
            //   msg: "Votre numéro doit contenir exactement 10 chiffres",
            // },
            isNumeric: {
              msg: "Le numéro ne doit contenir que des chiffres",
            },
          },
        },
      },
      {
        freezeTableName: true,
      }
    );
  
    return Client;
  };
  