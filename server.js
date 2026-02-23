const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());


let products = [
  {
    id: 1,
    title: "Fjallraven Backpack",
    price: 109.95,
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    rating: { rate: 3.9, count: 120 }
  },
  {
    id: 2,
    title: "Mens Casual T-Shirt",
    price: 22.3,
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
    rating: { rate: 4.1, count: 259 }
  }
];


app.get("/products", (req, res) => {
  res.status(200).json(products);
});



app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});



app.use(express.json());

app.post("/products/:id", (req, res) => {
  const newUser = {
    id: req.body.id,        
    name: req.body.name,
    role: req.body.role,
    title: req.body.title     
  };

  products.push(newUser);       

  res.status(201).json({
    message: "User created",
    user: newUser
  });
});


app.get("/products/category/:type", (req, res) => {
  const type = req.params.type.toLowerCase();

  const filteredProducts = products.filter(
    p => p.category.toLowerCase() === type
  );

  res.json(filteredProducts);
});



app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.post("products/:id",(req,res)=>{
  console.log("Req body:",req.body);


  const product1 = {
  id:req.body[0].id,
  title:req.body[0].title,
  price:req.body[0].price

}
console.log("product1:", product1);
products.push(product1);


 const product2 = {
  id:req.body[1].id,
  title:req.body[1].title,
  price:req.body[1].price

}
console.log("product2:", product2);
products.push(product2);

 const product3 = {
  id:req.body[2].id,
  title:req.body[2].title,
  price:req.body[2].price
}
console.log("product2:", product2);
products.push(product2);




res.send("user Added");
});



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



// const express = require("express");
// const app = express();
// const PORT = 3000;

// app.use(express.json());

// let products = [
//   {
//     id: 1,
//     title: "Fjallraven Backpack",
//     price: 109.95,
//     category: "men's clothing",
//     image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
//     rating: { rate: 3.9, count: 120 }
//   },
//   {
//     id: 2,
//     title: "Mens Casual T-Shirt",
//     price: 22.3,
//     category: "men's clothing",
//     image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
//     rating: { rate: 4.1, count: 259 }
//   }
// ];

// app.get("/products", (req, res) => {
//   res.status(200).json(products);
// });

// app.get("/products/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const product = products.find(p => p.id === id);

//   if (!product) {
//     return res.status(404).json({ message: "Product not found" });
//   }

//   res.json(product);
// });

// app.get("/products/category/:type", (req, res) => {
//   const type = req.params.type.toLowerCase();

//   const filteredProducts = products.filter(
//     p => p.category.toLowerCase() === type
//   );

//   res.json(filteredProducts);
// });


// app.post("/products", (req, res) => {
//   const newProduct = req.body;

//   products.push(newProduct);

//   res.status(201).json({
//     message: "Single product added successfully",
//     data: newProduct
//   });
// });


// app.post("/products/bulk", (req, res) => {
//   const newProducts = req.body;

//   if (!Array.isArray(newProducts)) {
//     return res.status(400).json({
//       message: "Please send array of products"
//     });
//   }

//   newProducts.forEach(product => {
//     products.push(product);
//   });

//   res.status(201).json({
//     message: "Multiple products added successfully",
//     totalProducts: products.length,
//     data: products
//   });
// });


// app.use((req, res) => {
//   res.status(404).json({ message: "Route not found" });
// });


// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });












// const express = require("express");
// const app = express();

// app.use(express.json());


// const users = [
//   { id: 1, name: "Arjun", role: "student" },
//   { id: 2, name: "Priyesha", role: "mentor" }
// ];

// const addnewusers = [];

// app.get("/", (req, res) => {
//   res.send("Express server is running");
// });

// app.get("/users", (req, res) => {
//   res.status(200).json(users);
// });


// app.get("/users/:id", (req, res) => {
//   const userId = Number(req.params.id);
//   const user = users.find(u => u.id === userId);

//   if (!user) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   res.status(200).json(user);
// });


// app.post("/users", (req, res) => {
//   const newUser = {
//     id: users.length + 1,
//     name: req.body.name,
//     role: req.body.role
//   };

//   users.push(newUser);

//   res.status(201).json({
//     message: "User created",
//     user: newUser
//   });
// });


// app.post("/addnewusers", (req, res) => {
//   console.log("Req Body:", req.body);

  
//   if (!Array.isArray(req.body)) {
//     return res.status(400).json({
//       message: "Request body must be an array of users"
//     });
//   }

//   req.body.forEach(user => {
//     const newUser = {
//       id: user.id,
//       name: user.name,
//       role: user.role
//     };

//     addnewusers.push(newUser);
//   });

//   res.status(201).json({
//     message: "Users Added Successfully",
//     users: addnewusers
//   });
// });

// app.put("/users/:id", (req, res) => {
  
//   const userId = Number(req.params.id);
//   const index = users.findIndex(u => u.id === userId);

//   if (index === -1) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   users[index] = {
//     id: userId,
//     name: req.body.name,
//     role: req.body.role,
//     age:req.body.age
//   };

//   res.status(200).json({
//     message: "User replaced",
//     user: users[index]
//   });
// });



// // Start server
// app.listen(3000, () => {
//   console.log("Server started on port 3000");
// });