const mongoose = require('mongoose');
const coonectDB = async ()=>{
    try{
      const conn = await  mongoose.connect(process.env.MONGO_URI);
        console.log(`connected to database! ${conn.connection.host}`);
          }

        catch(error){
            console.error(`Error:${error.message}`);
            process.exit(1);

        }

  
};
module.exports = coonectDB;