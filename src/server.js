require('dotenv').config();
const express =require('express');
const connectDB=require('./config/db')
const cors=require('cors')
const app = express()
const blogRoutes = require('./routes/blogsRoutes');

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));


connectDB();

//routes
app.use('/api/v1/auth',require('./routes/authRoutes'))
app.use('/api/v1/destinations', require('./routes/destinationRoutes'));
app.use('/api/v1/faq', require('./routes/faqRoutes'));
app.use('/api/v1/packages', require('./routes/packageRoutes'));
app.use('/api/v1/adventures', require('./routes/adventureRoutes'));
app.use('/api/v1/blog', blogRoutes);

const PORT=process.env.PORT || 4000;
app.listen(PORT,()=>console.log(`Server is running on ${PORT}`))
