import dotenv from 'dotenv';
import app from './app.js';
import { testDatabase } from './config/db.js';
dotenv.config();

const PORT=process.env.PORT;


(async ()=>{
    try{
        await testDatabase();
        app.listen(PORT,()=>{
            console.log(`[API] Listening on http://localhost:${PORT}`);
        })
    }
    catch(err)
    {
         console.error('[BOOT] Failed to start server:', err);
         process.exit(1);
    }
})();