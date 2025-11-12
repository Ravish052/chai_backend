//require('dotenv').config({path : './.env'});


import dotenv from "dotenv"
import connectDb from "./db/index.js"

dotenv.config({
    path : './.env'
});

connectDb()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running on port ${process.env.PORT || 8000}`);
    });
})
.catch((err) => {
    console.error("Database connection failed:", err);
});