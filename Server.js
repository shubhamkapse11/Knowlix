const express = require('express'); 
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const connectDB = require('./config/db');


dotenv.config();

const app  = express();
app.use(bodyParser.json());



const startServerDb = async () => {
  await connectDB();
  app.listen(process.env.PORT || 6000, () => {
    console.log(`Server is running on port ${process.env.PORT || 6000}`);
  } )
};

 const userRoutes = require('./routes/UserRoutes');
app.use('/api/v1', userRoutes);
startServerDb();



