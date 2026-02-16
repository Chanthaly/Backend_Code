import jwt from 'jsonwebtoken';

const key = `-----IIEowIBAAKCAQEA12`;

export const genAccessJWT = (payload)=>{
    const accessOptions = {
        expiresIn:  process.env.JWT_AGE,
        algorithm: "HS256",
    }

    return jwt.sign(payload, key, accessOptions);
}  