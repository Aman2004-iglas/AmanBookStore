let mongoose = require("mongoose");

let bookSchema = new mongoose.Schema({
  name: String,
  author: String,
  price: Number,
  year: Number
});

let Book = mongoose.model("Book", bookSchema);
// module.exports = {Book};
module.exports = Book;