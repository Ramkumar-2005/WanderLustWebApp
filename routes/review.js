const express = require("express");
const router =express.Router({mergeParams: true}); // create the routes object throw the express.routers
const wrapAsync =require("../utils/wrapAsync.js");
const Review= require("../Models/review.js");
const Listing= require("../Models/listing.js");
const {validateReview, isLoggedIn, isReviewAuthor}=require("../middleware.js");
const review = require("../Models/review.js");
const { reviewSchema } = require("../schema.js");



const reviewController = require("../controllers/review.js");



//________________________________________________________________________________________________________//
// Reviews
// Post Route;
router.post("/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewController.createReview));



//________________________________________________________________________________________________________//
//delete riview rout ;

// router.delete("/:reviewId", 
//   wrapAsync(async (req, res) => {
//   let { id ,reviewId } = req.params;
//   console.log(id);
//   const listing = await Listing.findById(id);
//   await Listing.findByIdAndUpdate(id,{$pull: {reviews:reviewId}});
//   await Review.findByIdAndDelete(reviewId);
//   req.flash("success", "Listing deleted.");
//    return res.render(`/listings/${id} `);

// }));
router.delete("/:reviewId",
  isLoggedIn,
  isReviewAuthor,
   wrapAsync(reviewController.destroyReview));
//________________________________________________________________________________________________________//


module.exports=router;