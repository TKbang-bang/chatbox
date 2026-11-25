import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const fileFilter = (req, file, cb) => {
  const isImage = file.mimetype.startsWith("image/");
  if (isImage) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, `../../public/uploads/images/`));
  },

  filename: (req, file, cb) => {
    const now = Date.now();
    const originalName = file.originalname.replace(/\s+/g, "_");
    cb(null, `${now}_${originalName}`);
  },
});

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 },
});

export default upload;
