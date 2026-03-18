module.exports = (sequelize, DataTypes) => {
  const Partenaire = sequelize.define('Partenaire', {
      id_partenaire: { 
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        }, 
    raison_sociale: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'La raison sociale est obligatoire.' },
        notEmpty: { msg: 'Veuillez fournir la raison sociale.' }
      }
    },
    adresse: {
      type: DataTypes.STRING
    },
    ifu: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: {
        name: 'unique_ifu_constraint',
        msg: 'Cet IFU est déjà enregistré.'
      },
      validate: {
        isInt: { msg: 'L’IFU doit être un nombre entier.' },
        notNull: { msg: 'L’IFU est obligatoire.' }
      }
    },
    telephone: {
      type: DataTypes.STRING
    }, 
  },
{
    freezeTableName: true
  }

);

  return Partenaire;
};
