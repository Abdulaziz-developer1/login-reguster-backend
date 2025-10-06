const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

app.get("/getUsers", (req, res) => {
  const users = JSON.parse(fs.readFileSync("data.json", "utf-8"));
  res.json(users);
});

app.post("/register", (req, res) => {
  const users = JSON.parse(fs.readFileSync("data.json", "utf-8"));
  const users2 = JSON.parse(fs.readFileSync("users.json", "utf-8"));

  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    birthday: req.body.birthday,
    number: req.body.number,
    username: req.body.username
  };

  const newUser2 = {
    id: users.length + 1,
    name: req.body.name,
    birthday: req.body.birthday,
    number: req.body.number,
    password: req.body.password,
    username: req.body.username
  };

  users.push(newUser);
  users2.push(newUser2);

  fs.writeFile("data.json", JSON.stringify(users, null, 2), (err) => {
    if (err) throw err;
    res.json({ message: "User created successfully!", data: newUser });
  });
  fs.writeFile("users.json", JSON.stringify(users2, null, 2), (err) => {
    if (err) throw err;
  });
});

app.post("/login", (req, res) => {
    const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
    const users2 = JSON.parse(fs.readFileSync("data.json", "utf-8"));
    let foundUser = users.find(e => e.username == req.body.username && e.password == req.body.password);
    let index = users.indexOf(foundUser);
    if(foundUser){
        res.send(JSON.stringify({user: users2[index], token: "1234abcd1234"}))
    } else{
      res.send("Failed to login! Invalid Information!")
    }
})

app.listen(3000, () => {
  console.log("Backend is running!");
});
