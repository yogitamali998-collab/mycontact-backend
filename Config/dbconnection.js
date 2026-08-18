const monagoose = require("mongoose");
 const connectDB = async () => {
     try {
         const conn = await monagoose.connect(process.env.MONGO_URI);
          console.log(`MongoDB Connected: ${conn.connection.host}`);
            console.log(`Database: ${conn.connection.name}`);
            console.log(`Collection: ContactNode`);

    } catch (error) {
        console.log(`Error: ${error.message}`);
    }
};
module.exports = connectDB;