import {Router} from 'express'
import {getProductsList,getSingleProduct} from '../controllers/productController.js'

const router=Router();


router.get('/',getProductsList);
router.get('/:id',getSingleProduct);

export default router;