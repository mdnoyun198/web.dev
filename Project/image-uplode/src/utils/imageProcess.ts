import sharp from "sharp";
import { Buffer } from "node:buffer";

export type ImageOrientation = "landscape" | "portrait" | "square";

export interface ProcessedImageResult {
    data: Buffer;
    orientation: ImageOrientation;
}

export async function imageProcess(buffer: Buffer, quality: number = 80): Promise<ProcessedImageResult> {

    const { data, info } = await sharp(buffer)
        .webp({ quality })
        .toBuffer({ resolveWithObject: true });

    const width = info.width;
    const height = info.height;
    const ratio = width / height;

    let orientation: ImageOrientation;

    if (ratio > 1.05) {
        orientation = "landscape";
    } else if (ratio < 0.95) {
        orientation = "portrait";
    } else {
        orientation = "square";
    }

    return {
        data,
        orientation,
    };

}