import multer from "multer";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, '/tmp/my-uploads')
    },
    fileName: function (req, file, cb) {
        // const uniqueSuffix = Date.now() + '-' + Math.round
        //     (Math.random() * 1E9)
        cb(null, file.originalName)
    }
})

export const upload = multer({ storage: storage }) 