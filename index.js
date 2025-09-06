const express = require("express")
const dotenv = require("dotenv")
dotenv.config();
const app = express();
const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes');
const cookieParser = require("cookie-parser");
const userRoutes = require('./routes/userRoutes')
const projectRoutes = require("./routes/projectRoutes")
connectDB();

app.use(express.json());
app.use(cookieParser())

// home route 

const PORT = process.env.PORT || 5000;
app.get('/',(req,res)=>{
    res.send("welcome to skill sync Api")
})

app.use('/api/auth',authRoutes);

app.use("/api/user",userRoutes);

app.use('/api/projects',projectRoutes);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});