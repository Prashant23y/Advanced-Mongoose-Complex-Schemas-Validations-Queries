const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/user.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/", userRoutes);
app.use(errorHandler);

app.listen(8080, () => console.log("Server running on port 8080"));
