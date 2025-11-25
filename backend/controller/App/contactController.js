const db = require('../../models')

module.exports = {
    createContact: async (req, res) => {
        try {
            let contactCreate = await db.contacts.create(req.body)
            return res.status(200).json(contactCreate);
        } catch (error) {
            return res.status(500).json(error);
        }
    }
}