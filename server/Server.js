import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { clerkMiddleware, requireAuth } from '@clerk/express';
import aiRouter from './routes/aiRoutes.js';
import connectCloudinary from './configs/cloudinary.js';
import userRouter from './routes/userRoutes.js';

const app = express();

await connectCloudinary();

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

app.get('/',(req, res)=>res.send('server is live'));

app.use(requireAuth())

app.use('/api/ai', aiRouter);
app.use('/api/ai', userRouter);


const PORT=process.env.PORT ||3000;

process.on("unhandledRejection", (err) => {
  console.error("UNHANDLED:", err?.response?.status, err?.response?.data || err);
});


app.listen(PORT, ()=>{
  console.log('server is running on port', PORT);
});


