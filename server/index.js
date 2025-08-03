import express from 'express';
import connection from './config/db.js';
import cookieParser from 'cookie-parser';
import cors  from 'cors'
import userRoutepath from './router/userRouter.js'
import env from 'dotenv'
env.config();
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(cookieParser());


app.use(cors());




app.use('/api', userRoutepath)

app.get('/', (req, res) => {
    res.send('i am sanakhan')
})



const PORT = process.env.PORT || 3000
app.listen(PORT, () => {console.log(`server is listen o port ${PORT}`)
})