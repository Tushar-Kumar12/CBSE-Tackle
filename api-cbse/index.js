const express = require('express')
const app = express()
const config = require('dotenv').config
config()

const cors = require('cors')
const connect = require('./connection')
const student = require('./routes/student')
const practiceSet = require('./routes/practiceSets')
const quiz = require("./routes/quizes")
const impqa = require("./routes/impQA")

connect()

const allowedOrigins = ['http://localhost:5173', 'http://localhost:3000'];

const corsOptions = {
  origin: function (origin, callback) {
    if (allowedOrigins.includes(origin)) {
      callback(null, true); // Allow the origin
    } else {
      callback(new Error('Not allowed by CORS')); // Block the origin
    }
  },
  methods: ['GET', 'POST', 'PUT','PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true, // Allow cookies to be sent
};

// Use CORS middleware with the updated options
app.use(cors(corsOptions));
app.use(student)
app.use(practiceSet)
app.use(quiz)
app.use(impqa)



app.listen(3002,(err)=>{
    if (err)
        console.log(err)
    else
        console.log('server is running on 3002 port ')  
})