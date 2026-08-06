const User = require('../models/users.js');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '40d',
  });
};

const registerUser = async (req, res) => {
  try {
    const { name, email, password, image } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      image,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        image: user.image,
        isAdmin: user.isAdmin,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        image: user.image,
        isAdmin: user.isAdmin,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({
        message: 'Invalid email or password',
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// admin routees 
const getAllUsers = async (req,res)=>{
    try{

          const users = await User.find({})
    res.status(200).json(users);

    }
    catch(error){
        res.status(500).json({message:error.message});

    }
  

}
const getUserProfile = async (req,res)=>{
    try{
        const user = await User.findById(req.user._id).select('-password');
        if (user){
            res.status(200).json(user)


        }
        else{
            res.status(404).json({
                message : 'user not found'

            })
        }
    }
    catch(error){
        res.status(500).json({
            message : error.message
        })
    }
    
    
};


const updateUserProfile = async(req,res)=>{
    try{
        const user = await User.findById(req.user._id)

        if(user){
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            user.image = req.body.image || user.image;

            if(req.body.password){
                user.password = req.body.password;
            }

            const updatedUser = await user.save();

            res.status(200).json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                image: updatedUser.image,
                isAdmin: updatedUser.isAdmin,
                token: generateToken(updatedUser._id),
            });
        }
        else{
            res.status(404).json({
                message: 'user not found'
            });
        }
    }
    catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};


const deleteUser = async(req,res)=>{
    try{
        const user = await User.findByIdAndDelete(req.params.id)
        if(user){
            res.json({
                message : "user deleted!"
            })
        }
        else{
            res.status(400).json({
                message : "user not found"
            })
        }
    }
    catch(error){
        res.status(500).json({
            message : error.message
        })
    }
}

































module.exports = {
  registerUser,
  loginUser,
  getAllUsers,
  getUserProfile,
  updateUserProfile,
  deleteUser
};
