const Listing = require("../Models/listing");

  const Review = require("../Models/review");


//________________________________________________________________________________________________________//
module.exports.createReview = async(req,res) =>{
   let listing = await Listing.findById(req.params.id).populate("reviews");

   // console.log(listing);
    let newReview=new Review(req.body.review);
    newReview.author = req.user._id;
    console.log(newReview);
  //  console.log(newReview);
    listing.reviews.push(newReview);

  await newReview.save();
  //console.log(result);
  await listing.save();
 // console.log(result);


   // console.log("new review saved");
  // res.send("is submited");
  req.flash("sucess","Review Post!");
   res.redirect(`/listings/${listing._id}`);
};


//________________________________________________________________________________________________________//
module.exports.destroyReview = async (req, res) => {
  const { id, reviewId } = req.params;

  // Remove the review reference from the listing
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });

  // Delete the review document
  await Review.findByIdAndDelete(reviewId);

  req.flash("success", "Review deleted.");  // ✅ Optional flash message

  // ✅ Redirect back to the same listing page
  res.redirect(`/listings/${id}`);
}
//________________________________________________________________________________________________________//