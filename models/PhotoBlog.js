module.exports = (sequelize, DataTypes) => {
  const PhotoBlog = sequelize.define(
    "Photo_Blog",
    {
      id_photo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      photo_blog: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Veillez choisir une image." },
          notNull: { msg: "Veillez choisir une image." },
        },
      },
      id_blog: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      freezeTableName: true,
    }
  );

  return PhotoBlog;
};
