import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import cloudinary from "../lib/cloudinary.js";

// Signup a new user 
export const signup = async (req, res) => {
    const{fullName,email,password,bio}=req.body;

    try{
         if(!fullName||!email||!password||!bio){     return res .json({success:false,message:"Missing Details"})
        }
        const user = await User.findOne({email});
        if(user){   
            return res .json({success:false,message:"Missing Details"})
        }
        const salt = await bcrypt .genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);
        const newUser = await User.create({
            fullName,
            email,
            password:hashedPassword,
            bio
        });
        const token=generateToken(newUser._id);
        res.json({success:true,userData:newUser,token,message:"Account created successfully"})
     }
      catch(error){
        console.log(error.message);
        res.json({success:false,message:"Internal server error"})
          
    }
}
//Controller to login a user
export const login=async(req,res)=>{
    try{
        const{email,password}=req.body;
        const userData=await User.findOne({email});
        const isPasswordMatch = await bcrypt.compare(password, userData.password);
        if(!isPasswordMatch){
            return res.json({success:false,message:"Invalid credentials"});
        }
        const token=generateToken(newUser._id)
        res.json({success:true,userData,token,message:"Login successful"})
        



    } catch(error){
        console.log(error.message);
        res.json({success:false,message:error .message})

    }
}
    //controller to check if user authenticated
    export const checkAuth=(req,res)=>{
        res.json({success:true,user:req.user});

}
//Controller to update user profile
/*export const updateProfile = async (req, res) =>{
    try{
        const {profilepic,bio,fullName}=req.body;
        const userId = req.user._id;
        let updatedData = {};
        if (profilepic) {
            await User.findByIdAndUpdate(userId,{bio,fullName,profilepic}, {new: true});
        }
        else{
            const uplode=await cloudinary.uploader.upload(profilepic,{
            updateUser=await User.findByIdAndUpdate(userId, {profilepic:uplode. secure_url,bio ,fullName}, {new: true})
            }  
        res.json({success:true,user:updateUser})   
    } 
    catch(error) {
        console.log(error.message)
        res.json({success:false,message:error.message})

    }

} */

export const updateProfile = async (req, res) => {
    try {
        const { profilepic, bio, fullName } = req.body;
        const userId = req.user._id;

        let updatedData = { bio, fullName };

        if (profilepic) {
            // Upload image to Cloudinary
            const uploadResult = await cloudinary.uploader.upload(profilepic);
            updatedData.profilepic = uploadResult.secure_url;
        }

        const updatedUser = await User.findByIdAndUpdate(userId, updatedData, { new: true });

        res.json({ success: true, user: updatedUser, message: "Profile updated successfully" });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};
