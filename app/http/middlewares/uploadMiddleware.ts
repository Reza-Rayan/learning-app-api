import multer, {FileFilterCallback} from "multer";
import path from "path";
import fs from "fs";
import {Request} from "express";

/**
 * @param folder
 * @param allowedTypes
 * @param maxSize
 */

export const uploadMiddleware = (
    folder: string,
    allowedTypes: RegExp,
    maxSize: number = 10 * 1024 * 1024 // default: 10MB
) => {
    const uploadPath = path.join("public/uploads", folder);

    // Create folder if does not exist
    if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, {recursive: true});
    }

    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, uploadPath);
        },
        filename: function (req, file, cb) {
            const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
            const ext = path.extname(file.originalname);
            cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
    });

    const fileFilter = (
        req: Request,
        file: Express.Multer.File,
        cb: FileFilterCallback
    ) => {
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedTypes.test(ext)) {
            cb(null, true);
        } else {
            cb(new Error(`Invalid file type. Allowed types: ${allowedTypes}`));
        }
    };

    return multer({
        storage,
        limits: {fileSize: maxSize},
        fileFilter,
    });
};
