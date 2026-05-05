const express = require("express")
const cors = require("cors");
const { default: mongoose } = require("mongoose");
const authRoutes=require("./router/authRoutes")
const postRoutes=require("./router/postRoutes")

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/auth", authRoutes)
app.use("/api/posts", postRoutes)

app.get('/', (req, res) => {
    res.send('hello form backend')
})

mongoose.connect("mongodb://localhost:27017/social-media")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log("DB connection error:", err);
  });

app.listen(3000, () => {
   console.log("Server is running at http://localhost:3000");
})