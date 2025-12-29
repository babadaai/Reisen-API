require('dotenv').config();
const express =require('express');
const connectDB=require('./config/db')
const cors=require('cors')
const app = express()

app.use(cors())
app.use(express.json())

connectDB();

//routes
app.use('/api/v1/auth',require('./routes/authRoutes'))
app.use('/api/v1/destinations', require('./routes/destinationRoutes'));

const PORT=process.env.PORT || 4000;
app.listen(PORT,()=>console.log(`Server is running on ${PORT}`))
