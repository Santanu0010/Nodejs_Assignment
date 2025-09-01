import express from "express";

const app = new express();


/*
○ GET /users – Fetch the list of all users.
○ GET /users/:id – Fetch details of a specific user by ID.
○ POST /user – Add a new user.
○ PUT /user/:id – Update details of an existing user.
○ DELETE /user/:id – Delete a user by ID.
*/

//Choosed  port id as 4590
const port  = 4590;

app.use(express.json());

app.listen(port, () => {
    console.log(`port is: ${port}`);
})



app.get("/",(req,res) => {
    res.send("my api is working properly");
})

//validate all fields are filled 
function logger(req, res, next) {
  const { firstname, lastname, hobby } = req.body;

  if (!firstname || !lastname || !hobby) {
    return res.status(400).json({
      message: "Any field named firstname, lastname, and hobby are missing"
    });
  }
  next();
}

const users = [
    {
        id:1,
        firstname:"Chris",
        lastname:"Gayle",
        hobby:"Cricketer"
    },
    {
        id:2,
        firstname:"Lionel",
        lastname:"Messi",
        hobby:"Footballer"
    },
    {
        id:3,
        firstname:"Arijit",
        lastname:"Singh",
        hobby:"Singer"

    }
]

//created application multiple  middleware

app.use((req,res,next) =>{
    console.log("requested method name: " , req.method);
    next();

}, 
//learned from gfg  
(req,res,next) =>{ 
     const protocol = req.protocol;
    const host = req.hostname;
    const url = req.originalUrl;
    console.log(`Url is: ${protocol}://${host}:${port}${url}` );
    next();

},  (req,res,next) =>{ 
    //applied logic learned from mongoose class
    res.on("finish", () => {
        console.log("response status code: " , res.statusCode); 
    });
    next();
})


//get all user details 
app.get("/users", (req,res)=> {
    res.status(200).send(users);
})


//get specific user details
app.get("/users/:id", (req,res)=> {

    const userId = req.params.id; 

    //finding the correct user from users 
    const user = users.find((u) =>u.id ==userId );

    if(!user){  
        return res.status(404).json({message: "Searched user not found, check id please"});
    }

    res.send(user);
})

//add new user

app.post("/user",logger,(req,res) => {
    const {firstname,lastname,hobby} = req.body;
    const newUser={
        id:Math.random()*10,
        firstname:firstname,
        lastname:lastname,
        hobby:hobby
    }
    //pused newUser values to users
    users.push(newUser);
    res.status(201).json(newUser);
})

//updating any particular user by id
app.put("/user/:id",logger, (req,res) =>{

    //take the id from req
    const userId = req.params.id;

    //find the car 
    const user = users.find((u) => u.id == userId);

    //if not exist
    if(!user){
        return res.status(404)
        .json({message : "not found"})
    }

    const keys = Object.keys(req.body);

    keys.forEach((key) =>{
        user[key] = req.body[key];
    });

    res.status(200).send(users);

});

//delete user 
app.delete("/user/:id", (req,res) =>{
    //fetched the id 
    const userId = req.params.id;

    //target perticuler id
    const user  = users.find((u) => u.id == userId);

    //if not exist 
    if(!user){
        //for not found status is 404
        res.status(404).json({message: "not found"});

    }

    //filtered data from users
    const filterUsers = users.filter((u) => u.id != userId);

    //http status code and send 
    res.status(200).send(filterUsers);



})

