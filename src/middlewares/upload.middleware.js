import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null,'uploads/blogs/');
    },
    filename: (req, file , cb) => {
        const ext = path.extname(file.originalname);
        const uniqueName = Date.now()+'-'+Math.round(Math.round()*1E9)+ext;
        cb(null, uniqueName);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    const mime = allowedTypes.test(file.mimetypes);
    const ext = allowedTypes.test(path.extname(file.originalname).toLocaleLowerCase());

    if (mime && ext) {
        return cb (null, true);
    }

    cb(new Error ('solo se permiten imagenes jpg, jpeg, png'));
}

export const upload = multer({ storage, fileFilter});