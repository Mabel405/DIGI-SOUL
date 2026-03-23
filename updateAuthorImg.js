import mongoose from "mongoose";

const connectDB = async () => {
    await mongoose.connect('mongodb+srv://usermabel:usermabel@cluster0.qrogeju.mongodb.net/blog-app');
    console.log("DB Connected");
}

const run = async () => {
    await connectDB();

    const result = await mongoose.connection.collection('blogs').updateMany(
        {},
        { $set: { authorImg: "/author_img1.png" } }
    );

    console.log(`Actualizados: ${result.modifiedCount} blogs`);
    process.exit(0);
}

run().catch(err => {
    console.error(err);
    process.exit(1);
});