import bcrypt from "bcryptjs";
import User from "../../models/User";
import generateToken from "../../utils/generateToken";

const register =async(req ,res)=>{
    try{
        const{name,email,password}=req.body;
        if(!name || !email || !password){
            return res.status(404).json({
                success:false,
                message: "all field are required!!",
            })
        }
        const existingEmail = await User.findOne({email});
        if(existingEmail){
            return res.status(409).json({
                success : false,
                message :"this Email is already taken please try with next email!!"
            });
        }
        const hashedPassword = await bcrypt.hash(password,12);


        const user = await User.create({
            name,
            email,
            password : hashedPassword,
        });
    const token =generateToken(user._id);

    res.status(201).json({
        success :true,
        message :"user register successfully!",
        token,
        data:{
            id:user._id,
            name : user.name,
            email : user.email,
            role :user.role
        }
    });
    }catch(err){
        next(err);
    }
}
export default register;