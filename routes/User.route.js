import express from 'express';
import createToken from "../middlewares/CreateToken.js";
import Authenticate from "../middlewares/Auth.js";
import Usermodel from "../models/users.model.js";
import bcrypt from "bcrypt";
import isAdmin from '../middlewares/isAdmin.js';
import z from 'zod';

const router=express.Router();

router.get('/auth',Authenticate,async(req,res)=>{
    res.json({message:'User Authenticated',user_name:res.user.user_name})
})
router.get('/admincheck',Authenticate,isAdmin,async(req,res)=>{
    res.json({message:'Is Admin'})
})
router.post('/signup',async(req,res)=>{
    const {username,email,password}=req.body;
    const User = z.object({
        username: z.string().min(2, "Name must be at least 2 characters long"),
    email: z.email("Invalid email format"),
    phone: z.string().regex(/^\d{10}$/, "Phone must be a 10-digit number"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    addresses: z.array(
        z.object({
        street: z.string().optional(),
        city: z.string().min(2, "City is required"),
        state: z.string().optional(),
        pincode: z.string().regex(/^\d{6}$/, "Pincode must be 6 digits"),
        landmark: z.string().optional(),
        isDefault: z.boolean().default(false)
        })
    ).min(1, "At least one address is required")
    });
    const result = User.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({message:"Enter Appropriate Characters",result})
    } else {
        const isExisting= await Usermodel.findOne({user_name:username});
        if(isExisting){
            return res.status(400).json({message:"username already taken"})
        }else{
            const validData=result.data;
            const hashedPassword=await bcrypt.hash(validData.password,10);
            
            const newuser = new Usermodel({...validData,password:hashedPassword});
            
            await newuser.save();
            
            res.json({message:"User Created"});
        }
    }
});
router.post('/login',async(req,res)=>{
    const {username,password} = req.body;
    const User = z.object({
        username: z.string().min(4).max(20),
        password: z.string().min(4).max(20)
    });
    const result = User.safeParse({ username, password });
    if (!result.success) {
        res.status(400).json({message:"Enter Appropriate Characters",result})
    } else {
        const user = await Usermodel.findOne({username:username});

        if(user){
            const passwordCheck=await bcrypt.compare(password,user.password);
            if(passwordCheck){
                const token = createToken(res,user);
                console.log(req.cookies.token)
                res.json({message:'Login Success',jwt_token:token});
            }else{
                res.status(400).json({message:"Incorrect Password"})
            }
        }
        else{
            res.status(400).json({message:"user does not exist"});
        }
    }
});
router.post('/logout',async(req,res)=>{
    res.cookie('token',"",{
        httpOnly: true,
        secure: true,
        sameSite: 'None',
        path:'/',
        expires: new Date(0)
    });
    res.json({message:"User Logged Out"});
});
router.get('/:user_name',Authenticate,async(req,res)=>{
    
    const username=res.params
    
    const user = await Usermodel.findOne({username:username});

    res.json({user:user})
})


export default router;
