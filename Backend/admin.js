const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
const db = require("./config/db");

const R_route = require("./Router/userR");
app.use(express.json());
app.use(express.urlencoded());
app.use("/data", R_route);

app.listen(2300, () => {
  console.log("server listen");
});
