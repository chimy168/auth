import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
    try{
        const loginData = await req.json();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}auth/login`, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(loginData)
    })
    if(!res.ok){
        return NextResponse.json({message:"unauthorized"}, {status: 401})
    }

    const data = await res.json();

    const cookieStore = await cookies()
    cookieStore.set("better-auth.session_data", data.access_token, {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path:"/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return NextResponse.json(data)
    }catch(error){
        return NextResponse.json({message:"internal server error"}, {status: 500})
    }
}