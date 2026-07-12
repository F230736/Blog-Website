const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB =
  require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  "/api/users",
  require("./routes/userRoutes")
);

app.use(
  "/api/blogs",
  require("./routes/blogRoutes")
);

app.listen(
  process.env.PORT,
  () =>
    console.log(
      "Server running on port 5000"
    )
);