const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));

console.log("i am in server.js server baby");

app.listen(port,function() {
    console.log("server is running on port : https://localhost:"+port);
});