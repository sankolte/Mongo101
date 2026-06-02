const mongoose= require("mongoose");
const Chat = require("./models/chat.js"); 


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

let allchats = [{
    from: "neha",
    to: "priya",
    msg: "kay kartess",
    created_at: new Date()
},
{
    from: "rahul",
    to: "neha",
    msg: "kal college aayegi?",
    created_at: new Date()
},
{
    from: "amaan",
    to: "sanskar",
    msg: "bhai assignment bhej na",
    created_at: new Date()
},
{
    from: "priya",
    to: "neha",
    msg: "aaj khana bahar?",
    created_at: new Date()
},
{
    from: "sana",
    to: "riya",
    msg: "call pe aa jaldi",
    created_at: new Date()
},
{
    from: "kartik",
    to: "rahul",
    msg: "match dekh rahe kya?",
    created_at: new Date()
},
{
    from: "mohit",
    to: "aditya",
    msg: "bro notes bhej",
    created_at: new Date()
},
{
    from: "pratik",
    to: "sahir",
    msg: "scene kya hai raat ka?",
    created_at: new Date()
}];


 
Chat.insertMany(allchats);