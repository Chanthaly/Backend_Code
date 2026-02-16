 import express from 'express';
 const routes = express.Router();
  import {getUser,getUsers,deleteUser, editUser } from '../controller/user.controller.js'
 import { login, register } from '../controller/auth.controller.js';
import { verifyJWT } from '../middleware/jwt.middleware.js';
import { createProduct, getProduct, getProducts , deleteProduct, updateProduct} from '../controller/product.controller.js';
import { createSellProduct, getSellProducts } from '../controller/sell.controller.js';
import { uploadeFile } from '../controller/upload.controller.js';
import { getSummary } from '../controller/dashboard.controller.js';

  // physical route
  // authroute
  routes.post('/user/create', register);
  routes.post('/user/login',login);

  // user route
  routes.get('/getUser/:id',verifyJWT,getUser);
   routes.get('/getUsers',verifyJWT, getUsers);
   routes.put('/updateUser/:id',verifyJWT,editUser);
   routes.delete('/deleteUser',verifyJWT,deleteUser);
   ///dashboard
routes.get('/summary',verifyJWT, getSummary);

   /// route product
   routes.get('/get-product/:id',verifyJWT,getProduct);
   routes.get('/get-products',verifyJWT,getProducts);
   routes.post('/create-product',verifyJWT,createProduct);
   routes.delete('/delete-product/:id',verifyJWT,deleteProduct);
   routes.put('/update-product/:id',verifyJWT, updateProduct);
 /// routes product sell
 routes.get('/sell-product',verifyJWT,getSellProducts )
 routes.post('/create-items',createSellProduct)


 // pubile route
 routes.get('/public/products',getProducts)
 //upload file
  routes.post('/upload',verifyJWT,uploadeFile)

 export default routes;
