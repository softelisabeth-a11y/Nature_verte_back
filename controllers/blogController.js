const { ValidationError, UniqueConstraintError } = require("sequelize");
const { sequelize, Blog, CategorieBlog, PhotoBlog } = require("../models");


module.exports = {
  async read(req, res) {
    Blog.findAll({
      include: [
        {
          model: CategorieBlog,
          attributes: ["id_cat", "lib_cat"],
        },
        {
          model: PhotoBlog,
          attributes: ["id_photo", "photo_blog"],
        },
      ],
      order: [["createdAt", "DESC"]],
    })
      .then((blog) => {
        const message = "La liste des blogs a bien été récupérée.";
        res.json({ message, data: blog });
      })
      .catch((error) => {
        const message = `La liste des blogs n'a pu etre recupérée.Réessayez dans quelques instant`;
        res.status(500).json({ message, data: error });
      });
  },
    async readOne(req, res) {
  try {
    const blog = await Blog.findByPk(req.params.id, {
      include: [
        {
          model: CategorieBlog,
          attributes: ["id_cat", "lib_cat"],
        },
        {
          model: PhotoBlog,
          attributes: ["id_photo", "photo_blog"],
        },
      ],
    });

    if (!blog) {
      return res.status(404).json({ message: "Blog introuvable." });
    }

    res.json(blog);
  } catch (err) {
    console.error(err); // facultatif mais utile
    res.status(500).json({ message: "Erreur serveur." });
  }
}
,
  async recuperationMultipleBlog(req, res) {
    const { id_blog, titre, auteur, date_pub } = req.query;

    const whereClause = {};

    if (id_blog) whereClause.id_blog = id_blog;

    if (titre) whereClause.titre = titre;

    if (date_pub) {
      whereClause.date_pub = date_pub;
    }

    try {
      const blog = await Blog.findAll({
        where: whereClause,
        include: [
          {
            model: CategorieBlog,
            attributes: ["id_cat", "lib_cat"],
          },
          {
            model: PhotoBlog,
            attributes: ["id_photo", "photo_blog"],
          },
        ],
        order: [["createdAt", "DESC"]],
      });

      if (blog.length === 0) {
        return res.status(404).json({ message: "Aucun blog trouvé." });
      }

      return res.status(200).json(blog);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Erreur lors de la récupération des blogs.",
        error,
      });
    }
  },
  async lastBlog(req, res) {
  try {
    const dernierBlog = await Blog.findOne({
      include: [
        {
          model: CategorieBlog,
          attributes: ["id_cat", "lib_cat"],
        },
        {
          model: PhotoBlog,
          attributes: ["id_photo", "photo_blog"],
        },
      ],
      order: [["createdAt", "DESC"]], // Le plus récent en premier
    });

    if (!dernierBlog) {
      return res.status(404).json({ message: "Aucun blog trouvé." });
    }

    return res.status(200).json(dernierBlog);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Erreur lors de la récupération du dernier blog.",
      error,
    });
  }
}

};
