import { NextResponse, NextRequest } from "next/server";

export async function POST(req: NextRequest){
    const response = NextResponse.json({message: `Logged Out Successfully`});
    response.cookies.set('authToken', '', {httpOnly: true, maxAge: 0, path: '/'});
    return response;
}