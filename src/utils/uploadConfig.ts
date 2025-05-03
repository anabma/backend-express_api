import multer from "multer";
import path from "path";

type DestinationCallback = (error: Error | null, destination: string) => void;
type FilenameCallback = (error: Error | null, filename: string) => void;

const storage = multer.diskStorage({
  destination: (req, file, cb: DestinationCallback) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb: FilenameCallback) => {
    const uniqueName = `${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

export const upload = multer({ storage });
