const mongoose = require("mongoose");
const feedbackSchema = mongoose.Schema({
	user: {
		name: { type: String },
		id: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
	},
	name: { type: String },
	email: { type: String },
	body: { type: String },
	stars: { type: Number }
});

const Feedback = mongoose.model('Feedback', feedbackSchema);
module.exports = Feedback;

