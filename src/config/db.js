import {Pool} from 'pg';
import dotenv from 'dotenv';
dotenv.config();


const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl:process.env.NODE_ENV==='production'?{rejectUnauthorized:false}:false
});

export async function testDatabase()
{
    const res=await pool.query('SELECT NOW() as now');
    console.log("DB Connected Sucessfully at : ",res.rows[0].now);
}

export default pool;