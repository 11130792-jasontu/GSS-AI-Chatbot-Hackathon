import express from 'express';
const app = express()
const port = 3009
import router from "./lib/router.js";
app.use(express.json())
app.use(express.urlencoded({
    extended: true
}))
app.use("/api", router);
app.get("/", (req, res)=>{
    res.send("test");
})
app.listen(port, ()=>{
    console.log(`Listen on ${port}`)
})

