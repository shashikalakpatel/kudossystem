const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const usersRoute = require("./routes/users");
const kudosRoute = require("./routes/kudos");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api/users", usersRoute);
app.use("/api/kudos", kudosRoute);

app.listen(5000, () => {
console.log("Server running on port 5000");
});