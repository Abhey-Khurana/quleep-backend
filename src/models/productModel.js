import pool from '../config/db.js';

export async function listOfProducts()
{
    const q='SELECT id,name,category,price,image_url FROM products ORDER BY id asc';
    const result=await pool.query(q);
    return result.rows;
} 

export async function getProductById(id)
{
    const q='SELECT id,name,category,price,image_url,model_url FROM products where id=$1';
    const result=await pool.query(q,[id]);
    return result.rows[0]||null;
} 