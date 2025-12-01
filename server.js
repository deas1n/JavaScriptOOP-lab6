const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const port = 3000;


app.use(express.static(path.join(__dirname))); 

app.get('/weather', (_, res) => {
  const temperature = Math.floor(Math.random() * 31);  
  res.json({
    city: 'Kyiv',
    temperature: temperature
  });
});

const users = [
  { firstname: "Max", lastname: "Kulinok", score: 22 },
  { firstname: "Victor", lastname: "Nosaluk", score: 87 },
  { firstname: "Maria", lastname: "Zelenskya", score: 45 },
  { firstname: "Pasha", lastname: "Evdokimov", score: 70 },
  { firstname: "Nikita", lastname: "Litvinkov", score: 67 },
  { firstname: "Sasha", lastname: "Tomson", score: 55 },
  { firstname: "David", lastname: "Chaikovsky", score: 14 },
  { firstname: "Victorya", lastname: "Sosnitska", score: 88 },
  { firstname: "Yaroslav", lastname: "Doroshenko", score: 20 },
  { firstname: "Anton", lastname: "Martinov", score: 65 },
  { firstname: "Arthur", lastname: "Pozigun", score: 45 },
  { firstname: "Sofia", lastname: "Kovtunovych", score: 77 },
  { firstname: "Tanya", lastname: "Shevchuk", score: 35 },
  { firstname: "Oksana", lastname: "Melnyk", score: 69 },
  { firstname: "Bogdan", lastname: "Bogomdan", score: 50 },
  { firstname: "Mike", lastname: "Aiger", score: 75 },
  { firstname: "Nazariy", lastname: "Pobyvailo", score: 49 },
  { firstname: "Leonardo", lastname: "Turtle", score: 52 },
  { firstname: "Steve", lastname: "Minecraft", score: 62 },
  { firstname: "Tina", lastname: "Karol", score: 42 }
];

app.get('/fetchUsers', (req, res) => {
  const { sortBy, sortOrder } = req.query;
  let sortedUsers = [...users];

  if (sortBy && sortOrder) {
    sortedUsers = sortedUsers.sort((a, b) => {
      if (sortBy === 'firstName') {
        return sortOrder === 'asc' ? a.firstname.localeCompare(b.firstname) : b.firstname.localeCompare(a.firstname);
      }
      if (sortBy === 'lastName') {
        return sortOrder === 'asc' ? a.lastname.localeCompare(b.lastname) : b.lastname.localeCompare(a.lastname);
      }
      return 0;
    });
  }

  res.json(sortedUsers);
});

app.get('/getNewUsers', (req, res) => {
  const newUsers = users.slice(0, 5);
  res.json(newUsers);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));  
});

app.get('/gallery', (req, res) => {
  const galleryDir = path.join(__dirname, 'gallery');
  fs.readdir(galleryDir, (err, files) => {
    if (err) {
      return res.status(500).send('Не вдалося завантажити зображення');
    }

    const images = files.filter(file => file.match(/\.(jpg|jpeg|png|gif)$/i));
    res.json(images);
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
