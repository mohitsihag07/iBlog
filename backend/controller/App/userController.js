let db = require('../../models');   // FIXED

module.exports = {
  updateUser: async (req, res) => {
    try {
      let id = req.userId;   // coming from JWT

      if (!id) return res.status(400).json("Missing userId");

      let user = await db.users.findByPk(id);
      if (!user) return res.status(404).json("User not found");

      let updated = await user.update(req.body);

      res.status(200).json({ user: updated });

    } catch (error) {
      console.log(error);
      res.status(500).json("Internal Server Error");
    }
  }
};
