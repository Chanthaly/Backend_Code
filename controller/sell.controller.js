import dbExecute from "../db/db.js";
import { serviceMessage } from "../util/service.message.js";

///Arrow function
export const getSellProducts = async (req, res) => {
    let filter = '';

    const {search} = req.query;
    
    try {

        if(search) {
            filter = ` AND a.sell_id LIKE '%${search}%' `;
        }
        
      
const sql = "SELECT a.id,a.sell_id, b.name,a.qty, b.sellPrice, a.selled_at FROM tbsell a JOIN tbproducts b ON a.product_id = b.id WHERE 1 "+ filter;
        const params = [];

        const data = await dbExecute(sql, params);

        if(!data){
            return res.status(422).json({ message: serviceMessage.DATA_NOT_FOUND });
        }

        return res.status(200).json({ data: data });

    } 
    catch (error) {
        console.log(error)
        return res.status(500).json({ message: serviceMessage.SERVER_ERR });
    }
}

///Arrow function
export const createSellProduct = async(rq, rs) => {
    const { sell_id, product_id,qty } = rq.body;

    //// Validate data or validation data
    if(!product_id || !qty || !sell_id){
        return rs.status(422).json({statusCode: 422, message: serviceMessage.FIELD_IS_REQUIRED });
    }

    try {

        const checkProduct = await dbExecute(
            `SELECT*FROM tbproducts WHERE id=?`,
            [product_id]
        );

        if(!checkProduct || checkProduct[0].qty < qty){
            return rs.status(422).json({
                message: serviceMessage.PRODUCT_OUT_STOCK,
                reamin: checkProduct[0].qty
            });
        }

        const sql = "INSERT INTO tbsell(sell_id,product_id, qty) VALUES(?,?,?)";
        const params = [sell_id, product_id,qty];

        const data = await dbExecute(sql, params);

        //data = undefined | null | '' | 0 | empty | false

        if(!data){
            return rs.status(422).json({statusCode: 422, message: serviceMessage.OPERATION_FAIL});
        }

        const sql1 = `UPDATE tbproducts SET qty = qty - ? WHERE id  = ?`;
        const param1 = [qty, product_id]
        await dbExecute(sql1, param1);

        return rs.status(201).json({statusCode: 201, message: serviceMessage.OPERATION_SUCCESS });
        
    } catch (error) {
        console.log(error)
        return rs.status(500).json({ message: "server error" });
    }
}