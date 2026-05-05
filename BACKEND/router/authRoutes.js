const express = require("express");
const router = express.Router();
const { register, signin, getProfile, updateProfile } = require("../controllers/authcontroller")

router.post("/register", register)
router.post('/signin', signin)
router.post('/login', signin)

router.get('/profile/:userId', getProfile)
router.put('/profile/:userId', updateProfile)

module.exports = router;