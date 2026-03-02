const express = require('express');
const fs = require('fs/promises');
const app = express();
app.use(express.json());

const FILE = './users.json';


const getDB = async () => {
    try {
        const data = await fs.readFile(FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return []; 
    }
};

// 1. GET /user
app.get('/user', async (req, res) => {
    const users = await getDB();
    res.json(users);
});

// 2. GET /user/:id 
app.get('/user/:id', async (req, res) => {
    const users = await getDB();
    const user = users.find(u => u.id == req.params.id);
    user ? res.json(user) : res.status(404).json({ message: "User not found." });
});

// 3. POST /user 
app.post('/user', async (req, res) => {
    const users = await getDB();
    

    if (users.find(u => u.email === req.body.email)) {
        return res.status(400).json({ message: "Email already exists." });
    }


    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    const newUser = { id: newId, ...req.body };
    
    users.push(newUser);
    await fs.writeFile(FILE, JSON.stringify(users, null, 2));
    res.status(201).json({ message: "User added successfully.", user: newUser });
});

// 4. PATCH /user/:id 
app.patch('/user/:id', async (req, res) => {
    let users = await getDB();
    const idx = users.findIndex(u => u.id == req.params.id);
    
    if (idx === -1) return res.status(404).json({ message: "User ID not found." });
    
    users[idx] = { ...users[idx], ...req.body };
    await fs.writeFile(FILE, JSON.stringify(users, null, 2));
    res.json({ message: "User updated successfully.", user: users[idx] });
});

// 5. DELETE /user/:id 
app.delete('/user/:id', async (req, res) => {
    let users = await getDB();
    const filtered = users.filter(u => u.id != req.params.id);
    
    if (users.length === filtered.length) return res.status(404).json({ message: "User ID not found." });
    
    await fs.writeFile(FILE, JSON.stringify(filtered, null, 2));
    res.json({ message: "User deleted successfully." });
});


const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));