const express = require('express');
const app = express();
const port = 8000;

// Middleware
app.use(express.json());

// Sample users array
let users = [
    { id: 121, name: "kalai", age: 19 },
    { id: 95, name: "kavi", age: 20 },
    { id: 92, name: "karthi", age: 127 }
];

// GET all users
app.get('/users', (req, res) => {
    res.send(users);
});

// GET single user by ID
app.get('/users/:id', (req, res) => {
    const userId = Number(req.params.id);
    const user = users.find((u) => u.id === userId);

    if (!user) {
        return res.status(404).send("User not found");
    }

    res.send(user);
});

// POST: Add new user
app.post('/users', (req, res) => {
    const newUser = req.body;

    // Validate body
    if (!newUser.id || !newUser.name || !newUser.age) {
        return res.status(400).send("Please provide id, name, and age");
    }

    users.push(newUser);

    res.send({
        message: "User added successfully",
        data: newUser
    });
});

// Start Server
app.listen(port, () => {
    console.log("Server is running on port", port);
});
