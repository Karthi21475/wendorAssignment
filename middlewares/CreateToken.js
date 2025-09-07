import jwt from "jsonwebtoken";

const createToken=(res,user)=>{
    
    const token=jwt.sign({userId:user._id,address:user.addresses[0],isadmin:user.role},process.env.SECRET_CODE);

    res.cookie('token', token, {
        httpOnly: true,
        secure: true,
        sameSite: "None",
        path:'/',
        maxAge: 30*24*3600000
    });

    return token;
}
export default createToken;
