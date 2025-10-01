 const express =require("express");
 const router = express.Router();
 const User = require("../model/user");
///create user
 router.post("/", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).send(user);
    } catch (e) {
        res.status(400).send(e);
    }
 });

 /// get all users
 router.get("/", async (req, res) => {
    try {
        const users = await User.find();
        
        res.status(200).json({statusCode : 200, message: "Users fetched successfully", data:users});
    } catch (e) {
        res.status(500).send(e);
    }
 });

 /// get single user
 router.get("/:id", async (req, res) => {
    const _id = req.params.id;
    try {
        const user = await User.findById(_id);
        if (!user) {
            return res.status(404).send();
        }
        res.send(user);
    } catch (e) {
        res.status(500).send(e);
    }
 });
router.put("/:id", async (req, res) => {
    const _id = req.params.id;
    try {
        const user = await User.findByIdAndUpdate(_id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!user) {
            return res.status(404).send();
        }
        res.send(user);
    } catch (e) {
        res.status(500).send(e);
    }
});
router.delete("/:id", async (req, res) => {
    const _id = req.params.id;
    try {
        const user = await User.findByIdAndDelete(_id);
        if (!user) {
            return res.status(404).json({stausCode: 404, message: "No user found with this ID" });
        }

        res.json({ message: "User deleted successfully", deletedUser: user });
    } catch (e) {
        res.status(500).json({ error: "Internal server error", details: e.message });
    }
});

module.exports = router;