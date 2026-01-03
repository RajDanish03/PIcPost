const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
   user:{
    type:mongoose.Schema.Types.ObjectId,ref:"user" // user refrence
   },
   imageUrl:{
    type:String,
    required:true
   },
   caption:{
      type:String,
      required:true
   },
    comments: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "comment"
    }
  ]

});
module.exports = mongoose.model("post",PostSchema);