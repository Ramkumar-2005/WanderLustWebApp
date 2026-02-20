// const Listing = require("../Models/listing");


// //________________________________________________________________________________________________________//
// module.exports.index=async(req,res)  => {
//     const allListings = await Listing.find({});
//     res.render("listings/index.ejs",{ allListings });
// };

// //________________________________________________________________________________________________________//
// module.exports.renderNewForm = (req,res) => {
//     res.render("listings/new.ejs");
// };

// //________________________________________________________________________________________________________//
// module.exports.showListing  = async (req,res) => {
//     let {id} = req.params;
//    const listing = await Listing.findById(id)
//    .populate({
//     path:"reviews",
//     populate:{
//         path:"author",
//     },
//    })
//    .populate("owner");
//    res.render("listings/show.ejs",{listing});
//   };


//   //________________________________________________________________________________________________________//
//   module.exports.createListing =async(req,res,next) => {
//       //  if(!req.body.listing){
//       //     throw new ExpressError(404, "Send valide data for listing")
//       // }
//       // //let {title,description,image,price,country,location} = req.body;
//       // let listing = req.body.listing;
//       // console.log(listing);
    
//       // const newListing = new Listing(req.body.listing);
//       // if(!newListing.title){
//       //     throw new ExpressError(400,"Title is missing");
//       // }
//       //  if(!newListing.description){
//       //     throw new ExpressError(400,"descritpion is missing");
//       // }if(!newListing.location){
//       //     throw new ExpressError(400,"location is missing");
//       // }
//       //  if(!newListing.country){
//       //     throw new ExpressError(400,"country is missing");
//       // }

//        let url = req.file.path;
//       let filename= req.file.filename;
//       const newListing = new Listing(req.body.listing);
//       newListing.owner = req.user._id;
      
//       newListing.image={url, filename};
//       await newListing.save();
//       console.log(url,"..", filename);
//       // if(!Listing){
//       //    req.flash("error", "Listing your requested for does not exist")
//       // }
//       req.flash("sucess","new Listing Created");
//       res.redirect("/listings");
//     };


// //________________________________________________________________________________________________________//
//     module.exports.renderEditeFile = async (req,res) => {
//         let {id} = req.params;
//         //console.log(id)
//        const listing = await Listing.findById(id);
//         if(!Listing){
//            req.flash("error", "Listing your requested for does not exist")
//            res.redirect("/listings")
//         }
//         let originalImageUrl = listing.image.url;
//       originalImageUrl=  originalImageUrl.replace("/upload","/upload/w_250");
//        // req.flash("sucess","Listing Edited!");

//        res.render("listings/edit.ejs", {listing , originalImageUrl});
//     };


// //________________________________________________________________________________________________________//
//     module.exports.updateListing = async (req, res) => {
//     const { id } = req.params;
// //<------------------------------------------------------------------>
//   let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});
  
//      if(typeof req.file !=="undefined"){   //typeof operator are checked the any variable are undefined or not ;
//      let url = req.file.path;
//      let filename= req.file.filename;
//      listing.image={url, filename};
//       await listing.save();
//      }

//     req.flash("success", "Listing Updated!");
//     res.redirect(`/listings/${id}`);


//     };

// //<------------------------------------------------------------------>

//   //   const updatedData = {
//   //     ...req.body.listing,
//   //     image: {
//   //       url: req.body.listing.image,  // make sure this exists in the form
//   //       filename: "imageFile"         // static or dynamic name
//   //     }
//   //   };

//   //   const updatedListing = await Listing.findByIdAndUpdate(id, updatedData, { new: true });

//   //   if (!updatedListing) {
//   //     req.flash("error", "Listing not found.");
//   //     return res.redirect("/listings");
//   //   }

//   //   req.flash("success", "Listing Updated!");
//   //   res.redirect(`/listings/${id}`);
//   // };
// //   <---------------------------------------------------------------------------------------------------->
// //     router.put("/:id",
// //     isLoggedIn,
// //     isOwner,
// //     validateListing,  
// //     wrapAsync(async (req,res) => {
// //     let {id} =req.params;
// //     // console.log(req.body.listing);
// //     let newData = {
// //         title:req.body.listing.title,
// //         description:req.body.listing.description,
// //         price:req.body.listing.price,
// //         country:req.body.listing.country,
// //         location:req.body.listing.location,
// //         image : {
// //             url:req.body.listing.image,
// //             filename : "imageFile"
// //         }
// //     };
// //     await Listing.findByIdAndUpdate(id,req.body.listing);
// //      if(!Listing){
// //        req.flash("error", "Listing your requested for does not exist")
// //     }
// //      req.flash("success","Listing Updated!");
// //      res.redirect(`/listings/${id}`);
// // }))
// // router.put(
// //     "/:id", 
// //     isLoggedIn,
// //     //isOwner,
// //     validateListing,
// //     wrapAsync(async (req,res) => {
// //     let {id} =req.params;
// //    await Listing.findByIdAndUpdate(id,{...req.body.listing});
// //    req.flash("sucess","Listing Updated!");
// //    res.redirect(`/listings/${id}`);
    
// // }));

//   //________________________________________________________________________________________________________//
//   module.exports.destroyListing =async(req,res) => {
//           let { id } =req.params;
//           let deletedListing = await Listing.findByIdAndDelete(id);
//           // console.log(deletedListing);\
//           if(!Listing){
//           req.flash("error", "Listing your requested for does not exist")
//       }
//           req.flash("sucess","Listing Deleted!");
//           res.redirect("/listings");
//       };
//   //     //new rout create
//   //     router.get("/testListing",async(req,res)=>{
//   //     let sampleListing=new Listing({
//   //     title:"My new Villa",
//   //     description:"By the beach",
//   //     price:1200,
//   //     location:"GOA",
//   //     countary:"India",
//   //     });
  
//   //    await sampleListing.save();
//   //    console.log("sample was saved");
//   //    res.send("successful testing");
//   //   });

//   //________________________________________________________________________________________________________//
// module.exports.renderSearchListing = async (req, res) => {
//   const query = req.query.q || "";  // get ?q= from URL

//   const listings = await Listing.find({
//     $or: [
//       { title: { $regex: query, $options: "i" } },
//       { description: { $regex: query, $options: "i" } },
//       { location: { $regex: query, $options: "i" } } // optional, if you store locations
//     ]
//   });

//   res.render("listings/search.ejs", { listings, query });
// };


// //________________________________________________________________________________________________________//
// module.exports.index = async (req, res) => {
//   // ⬇️ URL se ?category=Rooms jaise query nikal lo
//   const { category } = req.query;

//   // ⬇️ filter banao (agar category hai to us par, warna sab)
//   const filter = {};
//   if (category) filter.category = category;

//   // ⬇️ NOTE: yahin par 'allListings' naam se hi bhej rahe hain
//   const allListings = await Listing.find(filter);

//   // ⬇️ category bhi bhej rhe, taaki view me dikha sako "filter active"
//   res.render("listings/index.ejs", { allListings, category });
// };


// module.exports.showListing = async (req, res) => {
//     let { id } = req.params;

//     const listing = await Listing.findById(id)
//         .populate("owner")   // ⭐ MOST IMPORTANT LINE
//         .populate({
//             path: "reviews",
//             populate: {
//                 path: "author"
//             }
//         });

//     if (!listing) {
//         req.flash("error", "Listing not found");
//         return res.redirect("/listings");
//     }

//     res.render("listings/show", { listing });
// };



const Listing = require("../Models/listing");


//________________________________________________________________________________________________________//
module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
};


//________________________________________________________________________________________________________//
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};


//________________________________________________________________________________________________________//
module.exports.showListing = async (req, res) => {
    let { id } = req.params;

    const listing = await Listing.findById(id)
        .populate("owner")
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            },
        });

    if (!listing) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", { listing });
};


//________________________________________________________________________________________________________//
module.exports.createListing = async (req, res, next) => {

    try {

        console.log("Current User:", req.user);
        console.log("Body:", req.body);
        console.log("File:", req.file);

        // SAFE FILE CHECK
        if (!req.file) {
            req.flash("error", "Image upload failed");
            return res.redirect("/listings/new");
        }

        let url = req.file.path;
        let filename = req.file.filename;

        const newListing = new Listing(req.body.listing);

        // SAFE USER CHECK
        if (req.user) {
            newListing.owner = req.user._id;
        }

        newListing.image = { url, filename };

        await newListing.save();

        console.log(url, "..", filename);

        req.flash("sucess", "new Listing Created");
        res.redirect("/listings");

    } catch (err) {
        console.error("CREATE ERROR:", err);
        next(err);
    }
};


//________________________________________________________________________________________________________//
module.exports.renderEditeFile = async (req, res) => {

    let { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing your requested for does not exist");
        return res.redirect("/listings");
    }

    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");

    res.render("listings/edit.ejs", { listing, originalImageUrl });
};


//________________________________________________________________________________________________________//
module.exports.updateListing = async (req, res) => {

    const { id } = req.params;

    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if (req.file) {
        let url = req.file.path;
        let filename = req.file.filename;

        listing.image = { url, filename };
        await listing.save();
    }

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};


//________________________________________________________________________________________________________//
module.exports.destroyListing = async (req, res) => {

    let { id } = req.params;

    let deletedListing = await Listing.findByIdAndDelete(id);

    if (!deletedListing) {
        req.flash("error", "Listing your requested for does not exist");
    }

    req.flash("sucess", "Listing Deleted!");
    res.redirect("/listings");
};


//________________________________________________________________________________________________________//
module.exports.renderSearchListing = async (req, res) => {

    const query = req.query.q || "";

    const listings = await Listing.find({
        $or: [
            { title: { $regex: query, $options: "i" } },
            { description: { $regex: query, $options: "i" } },
            { location: { $regex: query, $options: "i" } }
        ]
    });

    res.render("listings/search.ejs", { listings, query });
};


//________________________________________________________________________________________________________//
module.exports.index = async (req, res) => {

    const { category } = req.query;

    const filter = {};
    if (category) filter.category = category;

    const allListings = await Listing.find(filter);

    res.render("listings/index.ejs", { allListings, category });
};