import dbExecute from "../db/db.js";

export const getSummary = async (req, res) => {

    try {

        const userCount = await dbExecute('SELECT COUNT(*) AS total FROM tbusers',[]);
        const productCount = await dbExecute('SELECT COUNT(*) AS total FROM tbproducts',[]);
        const saleByToday = await dbExecute(`SELECT IFNULL(SUM(b.sellPrice * a.qty), 0) AS total, DATE_FORMAT(CURDATE(), '%Y-%m-%d') AS by_date  FROM tbsell a JOIN tbproducts b ON a.product_id=b.id WHERE DATE(a.selled_at) = CURDATE()`,[]);
        const saleByDates = await dbExecute(`SELECT SUM(b.sellPrice * a.qty) AS total, DATE_FORMAT(a.selled_at, '%Y-%m-%d') AS by_date  FROM tbsell a JOIN tbproducts b ON a.product_id=b.id WHERE DATE_FORMAT(a.selled_at, '%Y') = DATE_FORMAT(CURDATE(), '%Y') GROUP BY DATE_FORMAT(a.selled_at, '%Y-%m-%d') ORDER BY DATE_FORMAT(a.selled_at, '%Y-%m-%d') DESC`,[]);
        const saleByMonth = await dbExecute(`SELECT SUM(b.sellPrice * a.qty) AS prtotalice, DATE_FORMAT(a.selled_at, '%Y-%m') AS by_date  FROM tbsell a JOIN tbproducts b ON a.product_id=b.id WHERE DATE_FORMAT(a.selled_at, '%Y-%m') = DATE_FORMAT(CURDATE(), '%Y-%m') GROUP BY DATE_FORMAT(a.selled_at, '%Y-%m')`,[]);
        const saleByYear = await dbExecute(`SELECT SUM(b.sellPrice * a.qty) AS total, DATE_FORMAT(a.selled_at, '%Y') AS by_date  FROM tbsell a JOIN tbproducts b ON a.product_id=b.id WHERE DATE_FORMAT(a.selled_at, '%Y') = DATE_FORMAT(CURDATE(), '%Y') GROUP BY DATE_FORMAT(a.selled_at, '%Y')`,[]);

        const obj = {
            totalUser: userCount[0]?.total ?? 0,
            totalProduct: productCount[0]?.total ?? 0,
            saleByToday: saleByToday[0] ?? {},
            saleByDate: saleByDates ?? [],
            saleByMonth: saleByMonth[0] ??  {},
            saleByYear: saleByYear[0] ?? {}
        }
        
        return res.status(200).json(obj);

    } 
    catch (error) {
        console.log(error)
        return res.status(500).json({ message: "server error" });
    }
}