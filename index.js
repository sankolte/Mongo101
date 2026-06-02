const express = require("express");
const app = express();
const port = 3000;
const mongoose= require("mongoose");
const path= require("path");
const Chat = require("./models/chat.js");   // requirimg that chat.js file

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.urlencoded({extended:true}));
const methodOverride = require("method-override");
app.use(methodOverride("_method"));


main()
    .then((res)=>{
        console.log("connection succesful");

    })
    .catch((err)=>{
        console.log(`something is error : ${err}`);
    })

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}

// index route 

app.get("/chats",async (req,res)=>{
    
    let chats = await Chat.find({});
    console.log(chats);
    res.render("index.ejs",{chats});



});

//for getting a form i have to first use get req
app.get("/chats/new", (req,res)=>{
    res.render("new.ejs");


});

// create route

app.post("/chats",(req,res)=>{
    let {from,to,msg}=req.body;
    let newchat=new Chat({
        from:from,
        to:to,
        msg:msg,
        created_at:new Date()

    });
    newchat.save()
        .then((res)=>{
            console.log("Chat was saved");
        })
        .catch((err)=>{
            console.log("err occured");
        })

res.redirect("/chats");

});

// get req for editing the post basically to get a form jaha se we will wdit things 
app.get("/chats/:id/edit",(req,res)=>{
    let {id}=req.params;
    Chat.findById(id)
            .then((editdata)=>{
                console.log(editdata);
                res.render("edit.ejs",{editdata})
            })

            .catch((err)=>{
                console.log(err);
                res.send("error ocured");
            });

});

app.patch("/chats/:id", (req, res) => {
    const { id } = req.params; 
    const { from, to, msg } = req.body;

    Chat.findByIdAndUpdate(id, { from, to, msg }, { new: true })
        .then((updatedChat) => {
            res.redirect("/chats"); // go back to main page after update
        })
        .catch((err) => {
            console.log(err);
            res.send("Failed to update chat");
        });
});

app.listen(port,()=>{
    console.log("server is listening at 3000");
})