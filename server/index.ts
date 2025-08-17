import express from "express";
import cors from "cors";
const app=express();
app.use(cors());
app.use(express.static(process.cwd()+"/dist"));

app.listen(8888,()=>console.log("sever run port 8888"));