const {CategorieBlog, Blog, PhotoBlog } = require("../models");

module.exports = {
  async read(req, res) {
    CategorieBlog.findAll({ order: [["lib_cat", "ASC"]]})
      .then((categorie) => {
        const message = "La liste des Categories de blog a bien été récupérée.";
        res.json({ message, data: categorie });
      })
      .catch((error) => {
        const message = `La liste des Categories de blog n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },

  async read_with_blog(req, res) {
    try {
      const categories = await CategorieBlog.findAll({
        include: [
          {
            model: Blog,
            include: [
              {
                model: PhotoBlog,
                attributes: ["id_photo", "photo_blog"],
              },
            ],
          },
        ],
        order: [["lib_cat", "ASC"]],
      });

      const message = "La liste des catégories de blog a bien été récupérée.";
      return res.status(200).json({ message, data: categories });
    } catch (error) {
      console.error(error); // pour debug
      const message = `La liste des catégories de blog n'a pas pu être récupérée. Réessayez dans quelques instants.`;
      return res.status(500).json({ message, error });
    }
  }
};

