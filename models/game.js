const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const GameSchema = new Schema({
  title: { type: String, required: true },
  developer: { type: String, ref: "Developer", required: true },
  launch_date: { type: Date, ref: "Date", required: true},
  summary: { type: String, required: true },
  genre: { type: String, ref: "Genre" },
});

// Virtual for book's URL
GameSchema.virtual("url").get(function () {
  // We don't use an arrow function as we'll need the this object
  return `/catalog/game/${this._id}`;
});

// Export model
module.exports = mongoose.model("Game", GameSchema);