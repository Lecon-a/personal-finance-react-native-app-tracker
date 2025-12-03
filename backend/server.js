import express from 'express';
import dotenv from 'dotenv';

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5001

app.get("/", (req, res) => {
    res.send("It's working 123");
})


app.listen(PORT, () => {
    console.log('====================================');
    console.log(`Server is running on port ${PORT}`);
    console.log('====================================');
})


