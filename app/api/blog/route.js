import { NextResponse } from "next/server"
import { ConnectDB } from "../../../lib/config/db";
import { writeFile } from "fs/promises";
import fs from 'fs'
import BlogModel from "../../../lib/models/BlogModel";

const LoadDB = async () => {
    await ConnectDB();
}

LoadDB();

export async function GET(request){
    const blogId = request.nextUrl.searchParams.get("id");
    if (blogId) {
        const blog = await BlogModel.findById(blogId);
        return NextResponse.json({blog})
    }
    else{
        const blogs = await BlogModel.find({});
        return NextResponse.json({blogs})
    }
}

export async function POST(request){
    try {
        const formData = await request.formData();
        const timestamp = Date.now();

        const image = formData.get('image');
        const imageByteData = await image.arrayBuffer();
        const buffer = Buffer.from(imageByteData);
        const path = `./public/${timestamp}_${image.name}`;
        await writeFile(path, buffer);
        const imgUrl = `/${timestamp}_${image.name}`;

        const blogData = {
            title: `${formData.get('title')}`,
            subtitle: `${formData.get('subtitle')}`,
            description: `${formData.get('description')}`,
            category: `${formData.get('category')}`,
            author: `${formData.get('author')}`,
            image: `${imgUrl}`,
            authorImg: `${formData.get('authorImg')}`,
        }

        await BlogModel.create(blogData);
        return NextResponse.json({success:true,msg:"Blog Agregado"})
        
    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(request){
    try {
        const { id, title, subtitle, description, category } = await request.json();
        await BlogModel.findByIdAndUpdate(id, { title, subtitle, description, category });
        return NextResponse.json({ success: true, msg: "Blog Cambiado" });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function DELETE(request) {
    const id = request.nextUrl.searchParams.get('id');
    const blog = await BlogModel.findById(id);
    fs.unlink(`./public${blog.image}`, () => {});
    await BlogModel.findByIdAndDelete(id);
    return NextResponse.json({ msg: "Blog Eliminado" });
}