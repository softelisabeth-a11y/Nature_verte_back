module.exports = (sequelize, DataTypes) => {
  const Users = sequelize.define('User', {
      id_user: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
    nom: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      unique: {
        msg: 'Cet email est déjà utilisé.'
      },
      allowNull: false,
      validate: {
        isEmail: { msg: 'Email invalide.' }
      }
    },
    mot_de_passe: {
      type: DataTypes.STRING,
      allowNull: false
    },
    role: {
      type: DataTypes.STRING,
      allowNull: false
    },
     actif: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  });

  return Users;
};
