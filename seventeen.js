const express = require('express');
const app = express();

app.use(express.json());


let users = [
  { att: '80', Uid: 108243, total_sub: 14, bonus: '20', name: 'Dharmi' },
  { att: '75', Uid: 108244, total_sub: 10, bonus: '15', name: 'Vishwa' },
  { att: '90', Uid: 108245, total_sub: 18, bonus: '25', name: 'Dhruva' }
];



app.get('/user/:Uid', (req, res) => {
  const uid = parseInt(req.params.Uid);

  const user = users.find(u => u.Uid === uid);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json(user);
});



app.post('/user/:Uid', (req, res) => {
  const uid = parseInt(req.params.Uid);
  const newData = req.body;

  const userIndex = users.findIndex(u => u.Uid === uid);

  if (userIndex === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  
  users[userIndex] = { ...users[userIndex], ...newData };

  res.json({
    message: 'User updated successfully',
    user: users[userIndex]
  });
});



app.put('/user', (req, res) => {
  const newUser = req.body;

  users.push(newUser);

  res.json({
    message: 'New user created',
    users
  });
});


app.patch('/user/:Uid', (req, res) => {
  const uid = parseInt(req.params.Uid);
  const updateData = req.body;

  const userIndex = users.findIndex(u => u.Uid === uid);

  if (userIndex === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  users[userIndex] = {
    ...users[userIndex],
    ...updateData
  };

  res.json({
    message: 'User partially updated successfully',
    user: users[userIndex]
  });
});



app.listen(3000, () => {
  console.log('Server running on port 3000');
});
