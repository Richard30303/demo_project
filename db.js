const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/users", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("Connection to DB successful")).catch((err) => console.log(err));