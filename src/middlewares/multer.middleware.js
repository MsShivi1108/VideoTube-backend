import multer from 'multer';

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp"); // store in this folder
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname); // save with original name
  }
});

export const upload = multer({ storage: storage });
