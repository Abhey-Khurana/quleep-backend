import { listOfProducts,getProductById } from "../models/productModel.js";

export async function getProductsList(req,res,next){
    
    try{
        const items =await listOfProducts();
        res.json(items);
    }
    catch(err)
    {
        next(err);
    }
}

export async function getSingleProduct(req,res,next){
    
    try{
        const id=Number(req.params.id);
        if(!Number.isInteger(id)){
            res.statur(400).json({error:'Invalid Product Id.'});
        }
        const items=await getProductById(id);
        if(!items){
            res.status(404).json({error:'Product not Found.'});
        }
        res.json(items);
    }
    catch(err)
    {
        next(err);
    }
}