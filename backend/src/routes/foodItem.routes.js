const express= require("express");
const router= express.Router();
const authMiddleware= require("../middlewares/auth.middleware.js");
const foodItemController= require("../controllers/foodItem.controller.js")
const multer= require("multer");

const upload=multer({
    storage:multer.memoryStorage(),
})
    


/* /api/foodItem  [protected] */
//creating/uploading a food item
router.post('/',authMiddleware.authFoodPartnerMiddleware,upload.single("video"),foodItemController.createFood)

/* /api/foodItem  [protected] */
// creating this api to get the reels on the users page when the user will scroll through the page
router.get('/',authMiddleware.authUserMiddleware,foodItemController.getFoodReels)





module.exports= router;