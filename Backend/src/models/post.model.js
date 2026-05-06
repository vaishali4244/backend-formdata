const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  image: String,
  caption: String,
});

const postModel = mongoose.model("post", postSchema);

module.exports =postModel;

// "post" is the name of the collection in the database, and postSchema is the schema that defines the structure of the documents in that collection.