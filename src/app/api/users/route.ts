import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req:NextRequest){

    try{
        const body = await req.json();

        if (!body.name || !body.email || !body.password) {
      return NextResponse.json(
        { error: "Missing required fields (name, email, password)" },
        { status: 400 }
      );
    }
        const hashpassord= await bcrypt.hash(body.password,10);


        const user =await prisma.users.create({
            data:{
                name:body.name,
                email:body.email,
                password:hashpassord
            }
        })
        return NextResponse.json({
            msg:"user created sucessfully",
            user
        },{status:201});
    } catch (error) {
        console.error("Error creating user:", error);
        return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
    }
}