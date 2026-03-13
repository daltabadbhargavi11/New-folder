const express = require("express");
const multer = require("multer");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/fileUploaderDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const fileSchema = new mongoose.Schema({
filename:String
});

const File = mongoose.model("File",fileSchema);

const storage = multer.diskStorage({
destination:(req,file,cb)=>{
cb(null,"uploads/");
},
filename:(req,file,cb)=>{
cb(null,Date.now()+"-"+file.originalname);
}
});

const upload = multer({storage:storage});

app.post("/upload",upload.single("file"),async(req,res)=>{
const newFile = new File({
filename:req.file.filename
});

await newFile.save();

res.send("File uploaded successfully");
});

app.get("/files",async(req,res)=>{
const files = await File.find();
res.json(files);
});

app.delete("/delete/:id",async(req,res)=>{
await File.findByIdAndDelete(req.params.id);
res.send("Deleted");
});

app.listen(5000,()=>{
console.log("Server running on port 5000");
});