const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/fileDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

/* Storage configuration */
const storage = multer.diskStorage({
 destination: function(req, file, cb){
   cb(null, "uploads/");
 },
 filename: function(req, file, cb){
   cb(null, Date.now() + "-" + file.originalname);
 }
});

const upload = multer({ storage: storage });

/* Schema */
const fileSchema = new mongoose.Schema({
 filename: String,
 path: String
});

const File = mongoose.model("File", fileSchema);


/* Upload API */
app.post("/upload", upload.single("file"), async (req,res)=>{

 const newFile = new File({
   filename: req.file.filename,
   path: req.file.path
 });

 await newFile.save();

 res.send("File Uploaded Successfully");

});


app.listen(3000,()=>{
 console.log("Server running on port 3000");
});