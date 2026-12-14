const express = require('express');
const dotenv = require('dotenv').config();
const errorhandler = require("./middleware/errorhandler");
const connectDb = require('./config/connection');

connectDb();
const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use("/api/contacts", require("./routes/contactroutes"));
app.use("/api/users", require("./routes/userroutes"));
app.use(errorhandler);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});