const bcrypt = require("bcrypt");
const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken")
const User = require("../models/userModel");

//@desc register a user
//@route POST /api/users/register
const registerUser = asyncHandler(async (req,res)=>{
    const {username,email,password}=req.body;
    if(!username|| !email || !password){
        res.status(400);
        throw new Error("All fields are mandatory")
    }
    const userAvailable = await User.findOne({email});
    if (userAvailable){
        res.status(400);
        throw new Error("User already registered")
    }
    //hash password
    const hashedPassword = await bcrypt.hash(password,10);
    console.log("Hashed Password:",hashedPassword);
    const user = await User.create({
        username,
        email,
        password:hashedPassword,
    });
    console.log('User created.');
    if(user){
        res.status(201).json({_id:user.id,email:user.email});
    }else{
        res.status(400);
        throw new Error("User data not valid")
    }
});

//@desc Login a user
//@route POST /api/users/login
const loginUser = asyncHandler(async (req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        res.status(400);
        throw new Error("All fields are mandatory");
    }
    const user = await User.findOne({email});
    //compare password
    if(user && (await bcrypt.compare(password,user.password))){
        const accessToken = jwt.sign({
            user:{
                username:user.email,
                email:user.email,
                id:user.id
            }
        },process.env.ACCESS_TOKEN_SECRET,
        {expiresIn:"15m"}
    );
        res.status(200).json({accessToken});
    }else{
        res.status(401);
        throw new Error("Email or password is not valid");
    }
    res.json({message:"Log in user"});
});

//@desc Current User
//@route GET /api/users/current
const currentUser = asyncHandler(async (req,res)=>{
    res.status(200).json(req.user);
});

module.exports = {registerUser,loginUser,currentUser}