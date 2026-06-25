const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");
const app = express();
app.use(cors());
app.use(express.json());

async function connectDB() {

    try {

        await mongoose.connect(
            "mongodb+srv://admin:Reddy53@cluster0.odrquxr.mongodb.net/?appName=Cluster0"
        );

        console.log("MongoDB Connected");

        app.listen(5001, () => {
            console.log("Server running on port 5001");
        });

    } catch (error) {
    console.log("ERROR NAME:");
    console.log(error.name);

    console.log("ERROR MESSAGE:");
    console.log(error.message);

    console.log("FULL ERROR:");
    console.log(error);
}
}

connectDB();







app.get("/",(req,res)=>{
res.send("This is express running on localhost 5001");
});

app.post("/register", async (req,res)=>{

    const user = new User({
        name: req.body.name,
        password: req.body.password
    });

    await user.save();

    res.json({
        message:"User Saved Successfully"
    });

});

