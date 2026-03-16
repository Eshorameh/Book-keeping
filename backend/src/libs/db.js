import mangoose from 'mongoose';



export const connectDB = async (url) => {
    try {
       const conn = await mangoose.connect(process.env.MONGO_URL);
       console.log(`Connected to MongoDB: ${conn.connection.host}`); 
    } catch (error) {
        console.log("error connecting to database", error);
        process.exit(1); // Exit process with failure
    }}

    