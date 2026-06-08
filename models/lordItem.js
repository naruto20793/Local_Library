var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var LordItemSchema = new Schema({
  category: { type: String, required: true, enum: ['character','artifact','location'] },
  name: { type: String, required: true },
  role: { type: String },
  group: { type: String },
  power: { type: String },
  description: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('LordItem', LordItemSchema);
