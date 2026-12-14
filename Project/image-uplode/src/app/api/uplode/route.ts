
import { NextRequest, NextResponse } from "next/server";
import { imageProcess, ImageOrientation } from "@/utils/imageProcess";
import { Buffer } from "node:buffer";

import fs from "fs/promises"

const allowdImages = [".jpg", ".jpeg", ".png"];
const maxSize = 10 * 1024 * 1024; // 10 MB in bytes


export async function POST(req: NextRequest) {

    const fromData = await req.formData()

    // const body = await req.json()

    const authHeader = req.headers.get("hello");

    console.log(fromData)
    console.log(authHeader)




    const images = fromData.getAll('images') as File[];

    if (images.length === 0) {
        return NextResponse.json({ error: 'images not found' }, { status: 400 })
    }

    if (images.length > 5) {
        return NextResponse.json({ error: 'you uplode only 5 images' }, { status: 400 })
    }

    const mataData = []

    for (let i = 0; i < images.length; i++) {

        const file = images[i]
        const fileExtension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase()

        if (!allowdImages.includes(fileExtension)) {
            return NextResponse.json({ error: "uplode only jpg jpeg and png" }, { status: 400 })
        }
        if (file.size > maxSize) {
            return NextResponse.json({ error: "maximum images size 10MB" }, { status: 400 })
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        const { data, orientation } = await imageProcess(buffer)

        await fs.writeFile(`public/images/image${i + 1}.webp`, data)

        mataData.push({
            url: `images/image${i + 1}.webp`,
            orientation
        })

    }

    console.log(mataData)

    await fs.writeFile('src/data/images.json', JSON.stringify(mataData, null, 2))

    return NextResponse.json({ imgeUrl: 'hello' }, { status: 200 })


}