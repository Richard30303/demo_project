const express = require("express");
const app = express();
const db = require("./db");
const User = require("./model/user");
const userRouter = require("./routes/user_routes");

app.use(express.json());
app.use("/api/users", userRouter);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});