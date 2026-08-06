const express = require('express');
const dotenv = require('dotenv'); 
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes')
const orderRoutes = require('./routes/orderRoutes')
const cors = require('cors');








dotenv.config();


connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/users',userRoutes)
app.use('/api/products',productRoutes)
app.use('/api/orders',orderRoutes)

app.get('/', (req, res) => {
  res.send('Server is up and running!');
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});