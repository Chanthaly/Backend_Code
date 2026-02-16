import dbExecute from '../db/db.js';
import { serviceMessage } from '../util/service.message.js';

///Arrow function
export const getProducts = async (req, res) => {
    let filter = "";

    const {search} = req.query;

    try {

        if(search){
                filter = ` AND (name LIKE '%${search}%' OR slug LIKE '%${search}%')`;
        }



        const sql = "SELECT * FROM tbproducts WHERE 1 "+ filter;
        const params = [];
        const data = await dbExecute(sql, params);

        if(!data){
            return res.status(422).json({ message: serviceMessage.DATA_NOT_FOUND });
        }

        return res.status(200).json({
             data: data
             });

    } 
    catch (error) {
        console.log(error)
        return res.status(500).json({ message: "server error" });
    }
}

///Arrow function
export const getProduct = async (req, res) => {
    const { id } = req.params;

    ///validate id must not null or empty
    if(!id){
        return res.status(422).json({
            statusCode: 422,
             message: serviceMessage.EMPTY_ID
        })
    }

    try {
        
        const sql = "SELECT * FROM tbproducts WHERE id=?";
        const params = [id];

        const data = await dbExecute(sql, params);

        if(!data){
            return res.status(422).json({ message: serviceMessage.DATA_NOT_FOUND });
        }

        return res.status(200).json({ data: data });

    } 
    catch (error) {
        console.log(error)
        return res.status(500).json({ message: "server error" });
    }
}

// Create product
export const createProduct = async(rq, rs) => {
    const { name, description,slug,expired_at,qty,buyPrice,sellPrice,image } = rq.body;

    //// Validate data or validation data
    if(!name || !expired_at || !qty || !buyPrice || !sellPrice){
        return rs.status(422).json({statusCode: 422, message: serviceMessage.FIELD_IS_REQUIRED });
    }

    try {

        const sql = "INSERT INTO tbproducts(name, description,slug,expired_at,qty,buyPrice,sellPrice,image,created_by) VALUES(?,?,?,?,?,?,?,?,?)";
        const params = [name, description,slug,expired_at,qty, buyPrice,sellPrice,image, rq?.id];

        const data = await dbExecute(sql, params);

        //data = undefined | null | '' | 0 | empty | false

        if(!data){
            return rs.status(422).json({statusCode: 422, message: serviceMessage.OPERATION_FAIL });
        }

        return rs.status(201).json({statusCode: 201, message: serviceMessage.OPERATION_SUCCESS });
        
    } catch (error) {
        return rs.status(500).json({ message: serviceMessage.SERVER_ERR });
    }
}
export const deleteProduct = async(request, response) => {
    const id = request.params.id;

    if(!id){
        return response.status(422).json({statusCode: 422, message: serviceMessage.EMPTY_ID});
    }

    try {
        const data = await dbExecute(
            'DELETE FROM tbproducts WHERE id=?',
            [id]
        );


        if(!data || data.affectedRows < 1){
            return response.status(422).json({statusCode: 422, message: serviceMessage.OPERATION_FAIL });
        }

        return response.status(200).json({statusCode: 200, message: serviceMessage.OPERATION_SUCCESS });

    } catch (error) {
        console.log(error)
        return response.status(500).json({statusCode: 500, message: serviceMessage.SERVER_ERR});
    }
}
export const updateProduct = async (rq, rs) => {
    const {name, description,slug,expired_at,buyPrice,sellPrice,qty,image} = rq.body;
    const { id } = rq.params;

    //// Validate data or validation data
    if(!name || !expired_at || !qty || !id || !buyPrice || !sellPrice){
        return rs.status(422).json({statusCode: 422, message: serviceMessage.FIELD_IS_REQUIRED });
    }

    try {
        const data = await dbExecute(
            'UPDATE tbproducts SET name=?, description=?,slug=?,expired_at=?,buyPrice=?,sellPrice=?,qty=?,image=?,created_by=? WHERE id=?',
            [name, description,slug,expired_at,buyPrice,sellPrice,qty,image, rq.id, id]
        );
    
        if(!data || data?.affectedRows < 1){
            return rs.status(422).json({statusCode: 422, message: serviceMessage.DATA_NOT_FOUND});
        }
    
        return rs.status(200).json({statusCode: 200, message: serviceMessage.OPERATION_SUCCESS});

    } catch (error) {
        console.log({error})
        return rs.status(500).json({statusCode: 500, message: serviceMessage.SERVER_ERR});
    }
}