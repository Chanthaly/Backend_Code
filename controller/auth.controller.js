
import { serviceMessage } from "../util/service.message.js";
import dbExecute from "../db/db.js";
import bcrypt from 'bcrypt'
import {genAccessJWT} from '../util/jwtHelper.js'
export const register = async(req,res) => {
   const {username, password, role} = req.body; 
    


    if(!username || !password || !role || !["user", "admin"].includes(role)){
        return res.status(422).json({
            resultCode: 42200,
            message: serviceMessage.FIELD_IS_REQUIRED
        });
    } 


    try 
    {

        const key = bcrypt.genSaltSync(10);
        const newPwd = bcrypt.hashSync(password, key);

        const sql = `INSERT INTO tbusers(username, password, role) VALUES(?,?,?)`;
        const params = [username, newPwd, role]


        const result = await dbExecute(sql, params);

        if(!result){
            return res.status(422).json({
                resultCode: 42200,
                message: serviceMessage.OPERATION_FAIL
            })
        }


        return res.status(201).json({
            resultCode: 20001,
            message: serviceMessage.OPERATION_SUCCESS
        });
    } 
    catch (error) 
    {
        console.log(error);

        return res.status(500).json({
            resultCode: "ERR_500",
            message: serviceMessage.SERVER_ERR
        });
    }

}
export const login = async(req,res) => {
const {username, password} = req.body;

    if(!username || !password){
        return res.status(422).json({
            resultCode: 42200,
            message: serviceMessage.FIELD_IS_REQUIRED
        })
    }


    try 
    {
        const result = await dbExecute('SELECT*FROM tbusers WHERE username=?', [username]);

        if(!result){
                return res.status(422).json({
                resultCode: 42200,
                message: serviceMessage.USER_NOT_FOUND
            })
        }

        for(let i=0; i <= result.length-1; i++)
        {
            const isValid = bcrypt.compareSync(password, result[i].password); ///false|true
         
            if(isValid){
                const validUser = result[i] 
                const accToken = genAccessJWT({
                       id: validUser.id,
                        username: validUser.username,
                        role: validUser.role
                })
                return res.status(200).json({
                    resultCode: 200,
                    message: serviceMessage.OPERATION_SUCCESS,
                    token: accToken,
                    data: {
                        id: validUser.id,
                        username: validUser.username,
                        role: validUser.role
                    }
                })
            }
        }


        return res.status(422).json({
            resultCode: 42200,
            message: serviceMessage.USER_NOT_FOUND
        });

    } 
    catch (error) 
    {
        console.log(error)

        return res.send(500)
    }
}