const express = require('express');
const app = express();
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const PORT = process.env.PORT 
const BASE_URL = process.env.BASE_URL
const MONGO_URL = process.env.MONGO_URL
const cors = require('cors');

const userRoutes = require('./routes/user');


app.get('/', (req, res) => {
    res.send('Welcome to MERN Chat SERVER 110');
})

//cors
app.use(cors({
  origin:[BASE_URL],
  methods:["GET","POST","PUT","PATCH","DELETE"],
  allowedHeaders:["Content-Type","Authorization","x-access-token"]
}))

app.use(express.json());
app.use(express.urlencoded({ extended: true })) //ให้ Express อ่านข้อมูลจาก form (x-www-form-urlencoded) เช่นฟอร์ม HTML

//route
app.use("/api/v1/user", userRoutes);


if(!MONGO_URL){
    console.error("MONGO_URL is not defined in .env file")
}else{
    mongoose.connect(MONGO_URL).then(() =>{
        console.log("Connected to MongoDB Successfully!");
    }).catch((error) => {
        console.error("MongoDB connection error:", error)
    }
    )
}

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});