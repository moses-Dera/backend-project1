import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer'


const addUser = async (req,res)=>{
    try {
        let {firstName, lastName, email, password} = req.body; 

        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({message:"All fields are required"})
        }

        let checkEmail = await User.findOne({email});

        if (checkEmail) {
            return res.status(400).json({message:"user already exists, please login"})
        }

        let hashedPassword = await bcrypt.hash(password,10);

        let user = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        })


        let transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 587, // use 587 for TLS
            secure: false, // true for 465, false for 587
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
            tls: {
                rejectUnauthorized: false // accept self-signed certificates
            },
            connectionTimeout: 60000
        });

        let emailText = `
            <div>
                <h1 style="text-align:center">Good to have you onboard</h1>
                <p>We love to have you on-board Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero enim aspernatur voluptate! Eveniet, in adipisci tenetur aspernatur et iusto voluptate!</p>
                <p>MosesBlog Team.</p>
            </div>
        `

        await transporter.sendMail({
            from: `"No Reply" <${process.env.EMAIL_USER}>`,
            to:email,
            subject:"Welcome to MosesBlog",
            html:emailText
        });

        res.status(201).json({message:"Sign up successful"})


    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Internal server error"})
    }
}

const login = async (req,res)=>{
    try {
        let {email, password} = req.body;
        
        let checkUser = await User.findOne({email});

        if (!checkUser) {
            return res.status(400).json({message:"user does not exists"})
        }

        let checkPassword = await bcrypt.compare(password, checkUser.password);

        if (!checkPassword) {
            return res.status(400).json({message:"Incorrect Password"})
        }

        let token = jwt.sign({id:checkUser._id, role: checkUser.role}, process.env.SECRET_KEY, {expiresIn:"1hr"});

        res.cookie('token',token,{
            httpOnly: true, 
            secure: process.env.NODE_ENV === "production",
            sameSite : 'lax',
            expires: new Date(Date.now() + 60 * 60 * 1000)
        })

        res.status(200).json({message:"Login successful!"})
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Internal server error"})
    }
}

const delUser = async(req,res)=>{
    try {
        let {id} = req.params;

        let user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({message:"User not found"})
        }

        res.status(200).json({message:"user deleted successfully"})
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Internal server error"})
    }
}

const  getAllUser = async (req,res)=>{
  try {

     const users = await User.find()

    if(!users || users.length == 0) {
      return res.status(404).json({messaage:"no user found"})
    }
    //  res.status(200).json(users);
    
    res.status(200).json({
      message:"all user delivered successfully",
      users
    })
  }catch(error){
    console.log(error)
    res.status(500).json({message:"internal server errror"})
  }

}

const editUser = async (req, res)=>{
  try {
    const {id} = req.params;
    const {firstName, lastName, email, role} = req.body;

    const user = await User.findByIdAndUpdate(id, {firstName, lastName, email, role}, {new:true})

    if(!user) {
      return res.status(404).json({message:"user not found"})
    }

    res.status(200).json({
      message:"user updated successfully",
      user
    })
  }catch(error){
    console.log(error)
    res.status(500).json({message:"internal server errror"})
  }

}

//forgot password
 const forgotPassword = async (req, res) => {
    try {
        let email = req.body.email;
        let checkEmail = await User.findOne({email});
        if(!checkEmail){
            return res.status(400).json({message:"user does not exists"})
        }
        let resetToken = jwt.sign({id:checkEmail._id}, process.env.SECRET_KEY, {expiresIn:"5m"});

        let resetLink = `http://localhost:5173/reset-password/${resetToken}`
        
        let transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 587, // use 587 for TLS
            secure: false, // true for 465, false for 587
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
            tls: {
                rejectUnauthorized: false // accept self-signed certificates
            },
            connectionTimeout: 80000
        })    

        let textEmail = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
                <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <h1 style="text-align: center; color: #333; margin-bottom: 30px; font-size: 24px;">Reset Your Password</h1>
                    <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 25px;">We received a request to reset your password. Click the button below to create a new password:</p>
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="${resetLink}" style="background-color: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">Reset Password</a>
                    </div>
                    <p style="color: #888; font-size: 14px; margin-top: 25px;">This link will expire in 5 minutes for security reasons.</p>
                    <p style="color: #888; font-size: 14px;">If you didn't request this password reset, please ignore this email.</p>
                    <hr style="border: none; border-top: 1px solid #eee; margin: 25px 0;">
                    <p style="color: #666; font-size: 14px; text-align: center;">Best regards,<br><strong>MosesBlog Team</strong></p>
                </div>
            </div>
        `
        try {
            await transporter.sendMail({
                from: `"MosesBlog's team" <${process.env.EMAIL_USER}>`,
                to:email,
                subject:"Reset Password",
                html:textEmail
            })
            res.status(200).json({message:"Reset link sent to your email"})
        } catch (emailError) {
            console.error("sending failed:", emailError)
            res.status(500).json({message:"Failed to send reset link"})
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Internal server error"})
    }
 }

// reset password 

const resetPassword = async (req, res) => {
    try {
        let {resetToken} = req.params;
        let {password} = req.body;

        let decoded = jwt.verify(resetToken, process.env.SECRET_KEY);

        let hashedPassword = await bcrypt.hash(password, 10);

        let user = await User.findByIdAndUpdate(decoded.id, {password: hashedPassword}, {new:true})

        if(!user) {
            return res.status(404).json({message:"user not found"})
        }

        res.status(200).json({
            message:"password reset successfully",
            user
        })
    }catch(error){
        console.log(error)
        res.status(500).json({message:"internal server errror"})
    }
}

export {
    addUser,
    delUser,
    login,
    getAllUser,
    editUser,
    forgotPassword,
    resetPassword
}
