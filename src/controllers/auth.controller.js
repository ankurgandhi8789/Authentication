const userModel=require('../models/user.model.js')
const jwt=require('jsonwebtoken')

async function registerUser(req,res){
    const {username,email,password}=req.body;

    const isUserAlreadyExist=await userModel.find({email})
    
    if(isUserAlreadyExist){
        return res.status(401).json({
            message:"user already exits"
        })
    }
    
    const user= await userModel.create({username,email,password})

    const token = jwt.sign({
        id:user._id
    },process.env.JSON_SECRET)

    res.cookie('token',token)

    res.status(201).json({
        message:'user creted successfully',
        user
    })
}

module.exports={registerUser}