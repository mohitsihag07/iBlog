let bcrypt = require("bcrypt");
let jwt = require("jsonwebtoken");
let db = require("../../models");
 
module.exports = {
  login: async (req, res) => {
    try {
      let { email, password } = req.body;
 
      let user = await db.users.findOne({
        where: { email, role: 1 },
        raw: true,
        nest: true,
      });
 
      if (!user) {
        return res.status(404).json("user dosen't exist");
      }
 
      let match = bcrypt.compareSync(password, user.password);
      if (!match) {
        return res.status(401).json("Incorrect Password");
      }
 
      const token = jwt.sign({ userId: user.id }, "asdfghjkl", {
        expiresIn: "2d",
      });
 
      user.token = token;
      return res.status(200).json(user);
    } catch (error) {
      return res.status(500).json(error);
    }
  }
}