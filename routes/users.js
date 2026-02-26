const express = require('express');
const router = express.Router();


let users = [
    {
        firstName: "John",
        lastName: "wick",
        email:"johnwick@gamil.com",
        DOB:"22-01-1990",
    },
    {
        firstName: "John",
        lastName: "smith",
        email:"johnsmith@gamil.com",
        DOB:"21-07-1983",
    },
    {
        firstName: "Joyal",
        lastName: "white",
        email:"joyalwhite@gamil.com",
        DOB:"21-03-1989",
    },
];

// GET request: Retrieve all users
router.get("/",(req,res)=>{
  // Copy the code here
  res.send("Yet to be implemented")//This line is to be replaced with actual return value
});

// GET by specific ID request: Retrieve a single user with email ID
router.get("/:email",(req,res)=>{
  // Copy the code here
  res.send(JSON.stringify({users}, null, 4))//This line is to be replaced with actual return value
});


// POST request: Create a new user
router.post("/",(req,res)=>{
  users.push({
    "firstName": req.query.firstName,
    "lastName": req.query.lastName,
    "email": req.query.email,
    "DOB": req.query.DOB
  })
  res.send("El usuario " + req.query.firstName + " ha sido creado correctamente")//This line is to be replaced with actual return value
});


// PUT request: Update the details of a user by email ID
router.put("/:email", (req, res) => {
  // Copy the code here
  const email = req.params.email;
  let filtered_users = users.filter((user) => user.email === email);
  
  if (filtered_users.length > 0) {
    let filtered_user =filteres_users[0];

    //estraer y cargar DOB
    let DOB =req.query.DOB = req.query.DOB;
    if (DOB) {
      filtered_user.DOB = DOB;
    }

    //estraer y cragar el primer nombre
    let firstName = req.query.firstName;
    if (firstName) {
      filtered_user.firstName = firstName;
    }

    //estraer y cargar el apellido
    let lastName = req.query.lastName;
    if (lastName) {
      filtered_user.lastName = lastName;
    }

    //entrada de users old
    users = users.filter((user) => user.email != email);
    users.push(filtered_user);
    
    res.send("El usuario con email " + email + " ha sido actualizado correctamente");

  } else {
    res.send("El usuario con email " + email + " no existe");
  }
  });



// DELETE request: Delete a user by email ID
router.delete("/:email", (req, res) => {
  // Copy the code here
  const email = req.params.email;
   users = users.filter((user) => user.email != email);

   res.send ('El usuario con el email ${email} ha sido eliminado correctamente');
});

module.exports=router;
