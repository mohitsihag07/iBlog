const db = require("../../models");
const { Op } = require("sequelize");

module.exports = {
    createBlog: async (req, res) => {
  try {
    let thumbnailPath = "";

    if (req.file) {
      thumbnailPath = req.file.path
        .replace(/\\/g, "/")
        .replace(/^.*uploads/, "uploads");
    }

    const blog = await db.blogs.create({
      user_id: req.userId,
      category_id: req.body.category_id,
      title: req.body.title,
      thumbnail: thumbnailPath,
      content: req.body.content,
    });

    return res.status(200).json({ success: true, blog });

  } catch (error) {
    console.log(error);
    return res.status(500).json(error);
  }
},

    getMyBlogs: async (req, res) => {
        try {
            const blogs = await db.blogs.findAll({
                where: { user_id: req.userId },
                include: [
                    {
                        model: db.categories,
                        as: "category",
                        attributes: ["name"]
                    }
                ]
            });

            return res.status(200).json({ blogs });
        } catch (error) {
            console.log(error);
            return res.status(500).json(error);
        }
    },

    deleteBlog: async (req, res) => {
        try {
            const { id } = req.params;

            const blog = await db.blogs.findOne({
                where: { id, user_id: req.userId }
            });

            if (!blog) {
                return res.status(404).json("Blog not found or unauthorized");
            }

            await blog.destroy();

            return res.status(200).json({ message: "Blog deleted successfully" });

        } catch (error) {
            return res.status(500).json(error);
        }
    },


    updateBlog: async (req, res) => {
        try {
            const { id } = req.params;

            const blog = await db.blogs.findOne({
                where: { id, user_id: req.userId }
            });

            if (!blog) {
                return res.status(404).json("Blog not found or unauthorized");
            }

            let thumbnailPath = blog.thumbnail;

            // If new thumbnail uploaded
            if (req.file) {
                thumbnailPath = req.file.path;
            }

            await blog.update({
                title: req.body.title,
                category_id: req.body.category_id,
                content: req.body.content,
                thumbnail: thumbnailPath
            });

            return res.status(200).json({ message: "Blog updated", blog });
        } catch (error) {
            return res.status(500).json(error);
        }
    },

    getBlogById: async (req, res) => {
  try {
    const blog = await db.blogs.findOne({
      where: { id: req.params.id },
      include: [
        {
          model: db.categories,
          as: "category",
          attributes: ["id", "name"],
        },
      ],
    });

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    return res.status(200).json({ blog });

  } catch (error) {
    console.log(error);
    return res.status(500).json(error);
  }
},


   getBlogsByCategory: async (req, res) => {
  try {
    const blogs = await db.blogs.findAll({
      where: { category_id: req.params.id },
      include: [
        {
          model: db.categories,
          as: "category",
          attributes: ["id", "name"]
        }
      ]
    });

    return res.status(200).json({ blogs });
  } catch (err) {
    console.log(err);
    return res.status(500).json(err);
  }
},

getLatestBlogs: async (req, res) => {
  try {
    const blogs = await db.blogs.findAll({
      order: [["createdAt", "DESC"]],
      limit: 6, // change if you want more
      include: [
        {
          model: db.categories,
          as: "category",
          attributes: ["name"]
        }
      ]
    });

    return res.status(200).json({ blogs });
  } catch (err) {
    console.log(err);
    return res.status(500).json(err);
  }
},

getPaginatedBlogs: async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 6;
    const offset = (page - 1) * limit;

    const where = {};

    if (req.query.category_id) {
      where.category_id = req.query.category_id;
    }

    const { count, rows } = await db.blogs.findAndCountAll({
      where,
      limit,
      offset,
      order: [["createdAt", "DESC"]],
      include: [
        {
          model: db.categories,
          as: "category",
          attributes: ["id", "name"],
        },
      ],
    });

    return res.status(200).json({
      blogs: rows,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json(err);
  }
},

getRelatedBlogs: async (req, res) => {
  try {
    const blogId = req.params.id;

    const mainBlog = await db.blogs.findOne({
      where: { id: blogId }
    });

    if (!mainBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const relatedBlogs = await db.blogs.findAll({
      where: {
        category_id: mainBlog.category_id,
        id: { [Op.ne]: blogId }
      },
      include: [
        {
          model: db.categories,
          as: "category",
          attributes: ["name"]
        }
      ],
      order: [["createdAt", "DESC"]],
      limit: 10
    });

    return res.status(200).json({ relatedBlogs });

  } catch (error) {
    console.log(error);
    return res.status(500).json(error);
  }
},


getMyBlogsPaginated: async (req, res) => {
  try {
    const userId = req.userId; // logged-in user id
    const page = parseInt(req.query.page) || 1;
    const limit = 6;
    const offset = (page - 1) * limit;

    const { count, rows } = await db.blogs.findAndCountAll({
      where: { user_id: userId },   // 🔥 Important filter!
      limit,
      offset,
      order: [["createdAt", "DESC"]],
      include: [
        {
          model: db.categories,
          as: "category",
          attributes: ["id", "name"],
        },
      ],
    });

    return res.status(200).json({
      blogs: rows,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json(error);
  }
},

};
