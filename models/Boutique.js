module.exports = (sequelize, DataTypes) => {
  const Boutique = sequelize.define('Boutique', {
     id_boutique: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
    nom: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        name: 'unique_name_constraint',
        msg: 'cet nom de boutique est enrrégistreée déjà.'
      },
    },
    adresse: {
      type: DataTypes.STRING
    },
    telephone: {
      type: DataTypes.STRING
    },
    actif: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    photo: {
      type: DataTypes.STRING,
      defaultValue: true
    },
  id_partenaire: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Partenaire',
        key: 'id_partenaire'
      }
    }

  },
{
    freezeTableName: true
  }
);

  return Boutique;
};
