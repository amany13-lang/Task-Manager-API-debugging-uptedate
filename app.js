require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
app.use(express.json());

const connectDB = async () => {
 try {
 const connectDB = await mongoose.connect(process.env.DB_URL || "mongodb://localhost:27017/productDB");
 console.log(` MongoDB Connected`);
 } catch (error) {
 console.error("You have Error ")
 
 }
};

connectDB();

app.use("/api", taskRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
