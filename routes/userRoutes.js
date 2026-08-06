const express = require('express')
const {registerUser,loginUser, getAllUsers,getUserProfile,updateUserProfile,deleteUser} = require('../controllers/userController');
const {protect,admin} = require ('../middleware/authMiddleware')
const router = express.Router()



router.route('/register').post(registerUser)
router.route('/login').post(loginUser)
router.route('/').get(protect,admin,getAllUsers)
router.route('/profile').get(protect,getUserProfile).put(protect,updateUserProfile)
router.route('/:id').delete(protect,admin,deleteUser)

module.exports = router;
