const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const EntrySchema = new Schema({
  nome: { type: String, required: true },
  data: { type: String, required: true },
  hora: { type: String, required: true },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
module.exports = mongoose.model('Entry', EntrySchema);
