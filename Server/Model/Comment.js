const mongoose = require("mongoose");

const CommentSchema = new mongoose.Schema({
user:{
    type:mongoose.Schema.Types.ObjectId , ref:"user"
},
text:{
    type:String,
    required:true
}
});

module.exports = mongoose.model("comment", CommentSchema);
