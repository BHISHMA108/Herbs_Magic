const express = require('express');
const router = express.Router();
const Ingredients = require("../models/ingredient");
const authenticateUser = require("../middleware/authenticateUser")


router.get('/api/getAllIngredients', async (req, res) => {
    try {
        const ingredients = await Ingredients.find({});
        res.json({ingredients: ingredients});
    } catch (err) {
        console.error(err);
    }
})

router.get("/api/ingredients/", async (req, res) => {
    try {
        var ing = [];
        const ingredients = await Ingredients.find({});
        ingredients.forEach((item, index) => {ing.push(item.name)});
        // console.log(ing);
        res.json({ingredients: ing});
    } catch(err) {
        console.error(err);
    }
});

router.get("/api/ingredients/:ing", async (req, res) => {
    const ingName = req.params.ing;
    const ingredient = await Ingredients.find({name: ingName});
    res.json({ingredient});
});

router.post('/api/addIngredient', authenticateUser(['admin']), async (req, res) => {
    try {
        const data = req.body;
        const newIngr = new Ingredients({
            name: data.data.name,
            description: data.data.description,
            image: data.banner
        });

        const savedIng = await newIngr.save();
        // console.log(savedIng);
        res.status(200).json({message: "Ingredient Added Successfully", ingerdient: savedIng});
    } catch (err) {
        console.error(err);
        res.status(400).json({message: "Internal Server Error"});
    }
});

router.post('/api/getProductIngredients/', async (req, res) => {
    try {
        const prodIngredients = req.body.ingredients;
        const ingredients = await Ingredients.find({});

    } catch (err) {
        console.error(err);
    }
})


// API endpoint to edit a feedback document by ID
router.put("/api/ingredient", authenticateUser(['customer', 'admin']), async (req, res) => {
    try {
        const { feedbackId, headline, body, image } = req.body;
        const updatedFeedback = await Feedback.findByIdAndUpdate(
            feedbackId,
            { headline, body, image },
            { new: true }
        );
        if (updatedFeedback) {
            res.json(updatedFeedback);
        } else {
            res.status(404).json({ error: "Feedback not found" });
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to update feedback" });
    }
}
);


router.delete("/api/ingredient/:ingredientId", async (req, res) => {
    try {
        const {ingredientId} = req.params;
        const deletedIngredient = await Ingredients.findByIdAndRemove(ingredientId);
        res.status(200).json({message:"Ingredient Deleted", deletedFeedback});
        
    } catch (error) {
        res.status(500).json({ error: "Failed to delete ingredient" });
    }
});


module.exports = router;