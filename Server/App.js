const express = require("express");
let DB = require("./DB_Connections");
const cors = require("cors")
const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth",require("./Routes/authRoutes"));
app.use("/api/posts",require("./Routes/PostRoutes"));
app.use("/api/comments",require("./Routes/ComentRoutes"));



app.listen(5000,(req,res)=>{
    console.log("Server is Running On Port 5000");
    DB();
});
