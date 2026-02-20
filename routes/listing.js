// const express = require("express");
// const router =express.Router({mergeParams: true}); // create the routes object throw the express.routers

// const wrapAsync =require("../utils/wrapAsync.js");
// const ExpressError=require("../utils/ExpressError.js");
// const {listingSchema }=require("../schema.js");
// const Listing= require("../Models/listing.js");
// const {isLoggedIn, isOwner,validateListing} = require("../middleware.js");
// const { model } = require("mongoose");


// const listingController = require("../controllers/listing.js")
// const multer  = require("multer")
// const{storage} = require("../cloudConfig.js");
// const upload = multer({storage});


// //________________________________________________________________________________________________________//
// // it's index rout;
// // router.get("/", 
// //     wrapAsync(listingController.index));


// //<--------------------------------------------------------------------------------------------------------------->

// router.route("/")
//    .get(wrapAsync(listingController.index))
//    .post(isLoggedIn, 
    
//     upload.single("listing[image]"),
//     validateListing,
//     wrapAsync(listingController.createListing) );
   

// //<--------------------------------------------------------------------------------------------------------------->


// // Search route comes before the dynamic :id route
// router.get("/search", wrapAsync(listingController.renderSearchListing));
// router.get("/", wrapAsync(listingController.index));

// // Then the single listing route
// // router.get("/:id", wrapAsync(listingController.showListing));

// //________________________________________________________________________________________________________//
// //New Route:-
// router.get("/new" ,isLoggedIn,listingController.renderNewForm);
// // routes/listing.js


// //________________________________________________________________________________________________________//
//   //create router,
//   //router.post("/",isLoggedIn, validateListing,wrapAsync(listingController.createListing) );

// //________________________________________________________________________________________________________//
//   // show route
//  // router.get("/:id",wrapAsync(listingController.showListing));


//  //<--------------------------------------------------------------------------------------------------------------->

// router.route("/:id")
// .get(wrapAsync(listingController.showListing))
//       .put(
//   isLoggedIn,
//   isOwner,
//   upload.single("listing[image]"),
//   validateListing,
//   wrapAsync(listingController.updateListing))
//   .delete(
//         isLoggedIn,
//         isOwner,
//         wrapAsync(listingController.destroyListing)
//       );


//  //<--------------------------------------------------------------------------------------------------------------->
// //________________________________________________________________________________________________________//
// // Edit route
// router.get("/:id/edit",
//      isLoggedIn,
//      wrapAsync(listingController.renderEditeFile));

// //________________________________________________________________________________________________________//
// //Update route
// // router.put(
// //   "/:id", 
// //   isLoggedIn,
// //   isOwner,
// //   validateListing,
// //   wrapAsync(listingController.updateListing)
// // );

// //________________________________________________________________________________________________________//
// // Delete router,
//     // router.delete("/:id",
//     //     isLoggedIn,
//     //     isOwner,
//     //     wrapAsync(listingController.destroyListing)
//     //   );



   


// module.exports=router;


const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../Models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listing.js");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

/* ================= FIXED ROUTE ORDER ================= */

/* SEARCH ROUTE (must come before :id) */
router.get("/search", wrapAsync(listingController.renderSearchListing));

/* NEW FORM */
router.get("/new", isLoggedIn, listingController.renderNewForm);

/* INDEX + CREATE */
router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.createListing)
  );

/* SHOW / UPDATE / DELETE */
router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destroyListing)
  );

/* EDIT FORM */
router.get(
  "/:id/edit",
  isLoggedIn,
  wrapAsync(listingController.renderEditeFile)
);


module.exports = router;
