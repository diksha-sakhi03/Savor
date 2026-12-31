const express= require("express");
const router= express.Router();
const foodPartnerController= require("../controllers/foodPartner.controller.js")

router.get("/foodPartner/profile/:id",foodPartnerController.viewProfile);

module.exports= router;