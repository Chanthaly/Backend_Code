  import {serviceMessage} from '../util/service.message.js';
 import dbExecute  from '../db/db.js';
 import bcrypt from 'bcrypt';
export   const getUser = async(req,res) => {
// const id = req.params.id;
const { id } = req.params;
// i = not ("",'',empty,null,undefined)
if(!id)  {
  return res.status(200).json({
    resultCode:422,
    message: serviceMessage.EMPTY_ID 
  });
}

try 
{
const result = await dbExecute('SELECT*FROM tbusers WHERE id = ?', [id]);
if(!result || result.length === 0){
       
  return res.status(404).json({
            resultCode: 40004,
            message: serviceMessage.DATA_NOT_FOUND
        });
    }

      return res.status(200).json({
            resultCode:2000,
            message: serviceMessage.OPERATION_SUCCESS,
            data: result
        });
}
 catch (error) 
 {
   return res.status(500).json({
    resultCode:5000,
    message: serviceMessage.SERVER_ERR
   }) 
}
}
 export  const getUsers =  async(req,res) => {
let filter = "";

    try {

        const search = req.query?.search;

        if(search){
            filter= ` AND (username LIKE '%${search}%' OR role LIKE '%${search}%')`;
        }

        
        const sql = "SELECT * FROM tbusers WHERE 1 "+filter;
        const params = [];

        const data = await dbExecute(sql, params);

        if(!data){
            return res.status(422).json({ message: serviceMessage.DATA_NOT_FOUND });
        }

        return res.status(200).json({
          resultCode:200,
          message:serviceMessage.OPERATION_SUCCESS,
          data: data
         });

    } 
    catch (error) {
        console.log(error)
        return res.status(500).json({ message: "server error" });
    }
}

export const editUser =  async(req,res) => {
  const {id} = req.params;
  const {username, password, role} = req.body;
  
  if(!id){
    return res.status(422).json({ 
      resultCode: 42200,
      message: serviceMessage.EMPTY_ID
    });
  }

  if(!username || !password || !role){
    return res.status(422).json({
      resultCode: 42200,
      message: serviceMessage.FIELD_IS_REQUIRED
    });
  }

  try 
  {
    const key = bcrypt.genSaltSync(10)
    const newPassword = bcrypt.hashSync(password,key)
    const sql = `UPDATE tbusers SET USERNAME=?, PASSWORD=?, ROLE=? WHERE ID=?`;
    const params = [username, newPassword, role, id]; 

    const result = await dbExecute(sql, params);
    
    if(!result || result?.affectedRows === 0){
      return res.status(422).json({
        resultCode: 42200,
        message: serviceMessage.DATA_NOT_FOUND
      })
    }


    return res.status(200).json({
      resultCode: 2000,
      message: serviceMessage.OPERATION_SUCCESS
 
    });
  } 
  catch (error) 
  {
    console.log(error)
    return res.status(500).json({ message: "server error" });
  }

}
export const deleteUser = async(req,res) => {

// const id = req.query?.id;
const {id} = req.query;

    if(!id){
        return res.status(422).json({
          statusCode: 422, 
          message: serviceMessage.DATA_NOT_FOUND
        });
    }

    try {
        const data = await dbExecute(  
            'DELETE FROM tbusers WHERE id=?',
            [id]
        );


        if(!data){
            return res.status(422).json({
              statusCode: 422, 
              message: serviceMessage.DATA_NOT_FOUND
             });
        }

        console.log(data)

        if(data?.affectedRows < 1){
            return res.status(422).json({
              statusCode: 422,
               message: serviceMessage.DATA_EXISTS });
        }

        return res.status(200).json({
          statusCode: 200, 
          message: serviceMessage.OPERATION_SUCCESS
         });

    } catch (error) {
        console.log(error)
        return res.status(500).json({
          statusCode: 500,
           message: serviceMessage.SERVER_ERR
          
          });
    }

}