import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');
    } catch {
        console.error('MongoDB connection error');
    }
};

export default connectDB;