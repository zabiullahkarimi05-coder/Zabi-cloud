const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

app.post("/upload", upload.single("file"), (req, res) => {
  res.json({ success: true });
});

app.get("/files", (req, res) => {

  const files = fs.readdirSync("./uploads");

  const result = files.map(file => {

    const stats = fs.statSync(
      path.join("./uploads", file)
    );

    return {
      name: file,
      size: (stats.size / 1024).toFixed(2) + " KB",
      url: "/uploads/" + file
    };

  });

  res.json(result);

});

app.delete("/delete/:name", (req, res) => {

  const filePath = path.join(
    __dirname,
    "uploads",
    req.params.name
  );

  if(fs.existsSync(filePath)){
    fs.unlinkSync(filePath);
  }

  res.json({ success:true });

});

app.listen(3000, () => {
  console.log("🚀 Cloud Running On http://localhost:3000");
});