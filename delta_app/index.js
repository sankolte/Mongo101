const { faker } = require('@faker-js/faker');
const mysql= require("mysql2");
let express=require("express");
const port = 8080;
let app = express();
let path = require("path");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));



  const connection = mysql.createConnection({       // see createconnections is the method in mysql2 whichbis stoed in mysql variable so we jjst mysql.createconnections

        host: 'localhost',
        user: 'root',
        password: 'san@1406',
        database: 'delta_app'
    });


     let  getRandomUser = ()=> {
  return [
    faker.string.uuid(),
   faker.internet.username(),
     faker.internet.email(),               //array kiya retun taki easily db me jake store ho sake
   faker.internet.password(),
  ];
}


    // let q="INSERT INTO user (id,username,email,password) VALUES ?";  //basic layout matlab yaha se insert hoga anhi tak values nahi ayi but still yaha se hoga insert in db
    
    // let data=[];
    // for(let i=1; i<=100;i++){

    
    //   data.push(getRandomUser());      //data naam ke array me push karr diya sara data 100 log ka
    // }


    // try{
    // connection.query(q ,[data] , (err,result)=>{
    //   if (err) throw err

    //   console.log(result);

    // connection.end();    //always call this inside a callback 
    // })} 
     
    // catch(err){
    //   console.log(err);


    // }


app.get("/",(req,res)=>{
    
    let q = "SELECT COUNT(*) AS total FROM user;"      //AS total adds little bit of nitnetke pana
    try{
    connection.query(q,(err,result)=>{
        if(err) throw err;
        console.log(result[0].total);                   //result is  a array right [{"total":500}] luike this we want simple so we will access its firslt element by indexing rigjt>>
        let count = result[0].total;
        res.render("home.ejs",{count});

    });} 
    catch(err){
        console.log(err);
    }

});                                                     //yaha pe humne kahi bhi connection.end nahi likha coz no need here jaise he app.get wala req end hoga connection will automatically dismiss


app.get("/user",(req,res)=>{                            //this will show everything about the user execpt his password

    let q= "SELECT * FROM user";
   try{ connection.query(q,(err,users)=>{
    if(err) throw err;
     console.log(users);
    // res.send(result);
    res.render("show.ejs",{users});

    })}
    catch(err){
        console.log("error occured");
    };


})

//edit route -- 2 steps here
//1. her ekk user ke samne edit ka option denge so he user can edit based on id 
//basically here for just getting the form 


app.get("/user/:id/update",(req,res)=>{
   const {id}=req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;  //this is the proper synatx when we use namespace in sql 

   try{ connection.query(q,(err,result)=>{
    if(err) throw err;
     console.log(result);
     res.render("edit.ejs",{result});


    })}
    catch(err){
        console.log("error occured");
    };
})

//step 2  : actuallu updating DB

app.patch("/user/:id", (req, res) => {
    const { id } = req.params;
    let { password: formpass, username: newusername } = req.body;

    // Query to get existing user
    let q = `SELECT * FROM user WHERE id='${id}'`;

    try {
        connection.query(q, (err, result) => {
            if (err) throw err;

            let user = result[0];

            // Password check
            if (formpass != user.password) {
                return res.send("Invalid password ❌");
            }

            // Correct UPDATE query with WHERE clause
            let q2 = `UPDATE user SET username='${newusername}' WHERE id='${id}'`;

            try {
                connection.query(q2, (err, result) => {
                    if (err) throw err;

                   res.redirect("/user");
                   
                });
            } catch (err) {
                console.log(err);
            }
        });
    } catch (err) {
        console.log("error occured");
    }
});



app.listen(port,()=>{
    console.log("server is listening at server 8080");

});
   