import { dbConnect } from "@/lib/db";
import { NextResponse, NextRequest } from "next/server";
import User from "@/models/User";

export async function POST(req: NextRequest){
    try {
        await dbConnect();
        const {name, email, password, role } = await req.json();

        if(!name || !email || !password || !role){
            return NextResponse.json({error: `All fields are required`}, {status: 400});
        }

        const existing = await User.findOne({email});
        if (existing) return NextResponse.json({error: `Email already exists`}, {status: 400});

        const user = new User({name, email, password, role});
        await user.save();

        const {password: _, ...safeUser} = user.toObject();
        return NextResponse.json({message: `Registered`, user: safeUser}, {status: 201});
    } catch (e) {
        return NextResponse.json({error: `Server Error`}, {status: 500})
    }
}