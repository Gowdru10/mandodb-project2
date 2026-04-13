const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const connectDB = require("./config/db");

const app = express();
app.use(express.json());

connectDB();

// routes
app.use("/interns", require("./routes/internRoutes"));
app.use("/tasks", require("./routes/taskRoutes"));
app.use("/employees", require("./routes/employeeRoutes"));

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running ");
});