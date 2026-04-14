const express = require("express");
const app = express();
const cors = require('cors');
const bodyParser = require("body-parser");




// Routes
const transactionRoutes = require("./routes/index");



app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

app.use("/", transactionRoutes);


module.exports = app;
