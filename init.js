const mongoose = require("mongoose");
const Chat = require("./models/chat");

main()
.then(()=>{console.log("connection sucessfull")})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatschat');

  
}

const sampleChats = [
  {
    from: "nirvesh",
    to: "hitesh",
    msg: "Hey bro, are you free?",
    created_at: new Date()
  },
  {
    from: "hitesh",
    to: "nirvesh",
    msg: "Yes, tell me",
    created_at: new Date()
  },
  {
    from: "nirvesh",
    to: "hitesh",
    msg: "Send me your CV",
    created_at: new Date()
  },
  {
    from: "hitesh",
    to: "nirvesh",
    msg: "Sure, I will send it today",
    created_at: new Date()
  },
  {
    from: "nirvesh",
    to: "hitesh",
    msg: "Thanks 👍",
    created_at: new Date()
  }
];

Chat.insertMany(sampleChats);