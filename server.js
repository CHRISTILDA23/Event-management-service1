const express = require("express");
const http = require("http");
const cors = require('cors');
const helmet = require("helmet");
require('dotenv').config()
const PORT = process.env.PORT || 8080;
const app = express();
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(helmet({crossOriginResourcePolicy: false}));
app.disable('etag');
app.use(cors());
const eventDB=require('./config/db')
const eventData =require('./middlewares/sampleData')
 const db=require('./models/events.model');
 const router=require("./routes/index")
 app.use("/ems/v1",router);

// testing api for the server

 app.get('/ems/1', (req, res) => {
     console.log(`Service is Working...on ${PORT}`)
     return res.send(`now Service is Working...on ${PORT}`);
 })
 app.get('/ems/event/list',(req, res) => {
     
    return res.json(eventData);
})


// initialized the server
app.listen(PORT, async() => {
  console.log(`Server listening on ${PORT}`);
   try {
  await eventDB.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}

}
);
