import express, { type Application } from 'express';
import { PostRouter } from './modules/post/post.routes';

const app: Application = express();

app.use(express.json());

app.use('/posts', PostRouter);

app.get('/',(req, res)=>{
    res.send('hello world!')
})


export default app;