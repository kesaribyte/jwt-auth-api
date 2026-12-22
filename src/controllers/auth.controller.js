
const userModel = require("../Models/user.model");
const jwt = require("jsonwebtoken");

async function registeruser(req, res) {

    const { username, email, password } = req.body;



    const isUserAlreadyExists = await userModel.findOne({
        email
    })

    if (isUserAlreadyExists){
        return res.status(409).json({
            message: "user already present"
        })
        
    }

    const user = await userModel.create({
        username,
        email,
        password
    });

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET);


    res.cookie('token', token)

    res.status(201).json({
        message: "User registered successfully",
        user,

    });

}

module.exports = { registeruser };
