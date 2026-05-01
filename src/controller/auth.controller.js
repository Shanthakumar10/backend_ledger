const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');

// user registration controller 
// POST /api/auth/register
async function userRegisterController(req, res){
    const {email, name, password} = req.body;
    const isExists = await userModel.findOne({email:email});  
    if(isExists){
        return res.status(422).json({
            success:false,
            message:"User already exists with this email"
        })
    }
    const user = await userModel.create({email, name, password});
    const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: '3d'});

    res.status(201).json({
        success: true,
        message: "User registered successfully",
        token
    });
}

module.exports = {
    userRegisterController
}