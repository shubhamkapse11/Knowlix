const express = require('express'); 
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cookieParser = require('cookie-parser');

dotenv.config();

const app  = express();
app.use(bodyParser.json());
app.use(cookieParser());



const startServerDb = async () => {
  await connectDB();
  app.listen(process.env.PORT || 9000, () => {
    console.log(`Server is running on port ${process.env.PORT || 9000}`);
  } )
};

 const userRoutes = require('./routes/UserRoutes');
app.use('/api/v1', userRoutes);
startServerDb();



