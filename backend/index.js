import express from "express"
import ImageKit from "imagekit";
import cors from "cors";
const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
    origin: process.env.CLIENT_URL
}))

const imagekit = new ImageKit({
    urlEndpoint: process.env.IMAGE_KIT_ENDPOINT,
    publicKey: process.env.IMAGE_KIT_PUBLIC_KEY,
    privateKey: process.env.IMAGE_KIT_PRIVATE_KEY
  });

app.get("/api/upload",(req,res)=>{
    console.log("Request received at /api/upload");
    const result = imagekit.getAuthenticationParameters();
    console.log("Authentication Parameters:", result);
    res.send(result);
});

app.listen(port,()=>{
    console.log("Server Running- 3000");
    console.log("Allowed Origin:", process.env.CLIENT_URL);
});