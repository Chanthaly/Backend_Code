import { pool } from "../config/db.conf.js";
import { serviceMessage } from "../util/service.message.js";

const dbExecute = async (sql, params = []) => {
    let connection;

    try {
        connection = await pool.promise().getConnection();

        const [results] = await connection.execute(sql, params);
        
       return results;
    } catch (err) {
        console.log("❌ Database error:", serviceMessage.SERVER_ERR);
        throw err;
    } finally {
        if (connection) connection.release();
    }
};

export default dbExecute;