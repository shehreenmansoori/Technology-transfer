const express = require('express');
const router = express.Router();
const { getContacts,getOneContact,putContacts,createContacts,deleteContacts} = require('../controllers/contactcontroller');
const { validateToken } = require("../middleware/validToken");

router.use(validateToken);
router.route("/").get(getContacts);

router.route("/:id").get(getOneContact);

router.route("/:id").put(putContacts);

router.route("/").post(createContacts);

router.route("/:id").delete(deleteContacts);

module.exports = router;