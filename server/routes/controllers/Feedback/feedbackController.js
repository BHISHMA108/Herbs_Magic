const Feedback = require('../../../models/feedback');

const createFeedback = async (req, res) => {
	try {
		const { name, email, body, stars } = req.body;

		const user = {
			name: req.user.firstName + " " + req.user.lastName,
			id: req.user._id,
		};

		const feedback = new Feedback({ name, email, user, body, stars });
		const savedFeedback = await feedback.save();
		res.status(201).json({ message: 'Feedback created', feedback: savedFeedback });
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: 'Failed to create feedback' });
	}
};

const getFeedback = async (req, res) => {
	try {
		const feedback = await Feedback.find().sort({ _id: -1 });
		res.status(200).json({ feedback });
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: 'Failed to fetch feedback' });
	}
};

const editFeedback = async (req, res) => {
	try {
		const { feedbackId, name, email, body, stars } = req.body;

		const updatedFeedback = await Feedback.findByIdAndUpdate(
			feedbackId,
			{ name, email, body, stars },
			{ new: true }
		);

		if (updatedFeedback) {
			res.status(200).json({ message: 'Feedback updated', feedback: updatedFeedback });
		} else {
			res.status(404).json({ error: 'Feedback not found' });
		}
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: 'Failed to update feedback' });
	}
};


module.exports = {
	createFeedback,
	getFeedback,
	editFeedback,
};
