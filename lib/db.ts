import mongoose from "mongoose";

declare global {
    var mongoose: {
        conn: typeof mongoose | null; 
        promise: Promise<typeof mongoose> | null
    } | undefined
}

const MONGODB_URI = process.env.MONGODB_URI!;

if(!MONGODB_URI) {
    throw new Error('Missing Mongo url string in the env');
}

let cached = global.mongoose;

if(!cached) {
    cached = global.mongoose = {conn: null, promise: null};
}

export async function dbConnect(){

    if(cached.conn) return cached.conn;
    if(!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URI, {bufferCommands: false});
    }

    try {
        cached.conn = await cached.promise
        console.log("Database is connected");
    } catch (e) {
        cached.promise = null
        throw e;
    }

    return cached.conn;
}