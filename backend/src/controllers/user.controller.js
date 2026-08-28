import User from "../models/User.js";

export const getProfile =async(req ,res ,next)=>{
    try{
       
        const user = await User.findOne({
            clearkUserId :req.userId,
        });
        if(!user){
            return res.status(404).json({
                success : false,
                message : "User Not Found!!"
            });
        }
        res.status(200).json({
            success :true,
            user,

        });

    }catch(error){
        next(error);

    }
}
export const createUser = async(req,res,next)=>{
    try{
     const clerkUserId = req.userId;

    // User information sent from frontend
    const {
      username
    } = req.body;

    const existingUser = await User.findOne({ clerkUserId });

    if (existingUser) {
      return res.status(200).json({
        success: true,
        message: "User already exists",
        user: existingUser,
      });
    }

    // Create new MongoDB user
    const user = await User.create({
      clerkUserId,
      username,
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      user,
    });
  } catch (error) {
    console.error("Create user error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create user",
      error: error.message,
    });
}
}