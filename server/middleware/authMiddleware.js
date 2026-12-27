import jwt from 'jsonwebtoken';

const protect= (req, resp, next)=>{
    try{
        const authHeader= req.headers.authorization;
        if(!authHeader || authHeader.startsWith("Bearer ")){
            return resp.status
            (401).json({
                message:"not token provided  ",
            });
        }
        const token= authHeader.split("")[1];

        const decoded= jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        req.user={
            id:decoded.id,
        };
        next();
    }catch(error){
        return resp.status(401).json({
            message:error.message,
        });
    }
};
export default protect;