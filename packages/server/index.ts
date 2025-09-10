import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port: number = 4000;


app.get("/", (req: Request, res: Response) =>{
    res.send(`Hello from server`);
    console.log("Hello from server");
})

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});


