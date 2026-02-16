import  express from 'express';
import cor from 'cors';

import bodyParser from 'body-parser';
import routes from './route/index.route.js';
import { rootPath } from './util/multerHelper.js';

const server = express();
// middleware
server.use(bodyParser.json());
 server.use(express.urlencoded({extended: true}));
server.use(cor());
const rootImages = rootPath();
server.use('/upload', express.static(rootImages));
// physical  routing  (nested routes)
server.use('/api',routes)

  



server.listen(3000, () => {
    console.log(`Server is running on port ${3000}`)
});