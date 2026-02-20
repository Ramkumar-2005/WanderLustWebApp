

// const mongoose = require("mongoose");
// const express= require("express");
// const app = express();
// const path = require("path");
// const methodOverride = require("method-override");
// const ejsMate = require("ejs-mate");
// const ExpressError=require("./utils/ExpressError.js");
// const session = require("express-session");
// const flash=require("connect-flash");
// const passport = require("passport");
// const LocalStrategy = require("passport-local");
// const User = require("./Models/user.js");


// const listingsRouter = require("./routes/listing.js");
// const reviewsRouter=require("./routes/review.js");
// const userRouter = require("./routes/user.js");




// require('dotenv').config();
// // console.log("Mongo URI:", process.env.URI);

// main()
// .then(() =>{
//     console.log("connected to DB");
// })
// .catch((err)=>{
//     console.log(err); 
// });
// async function main() {
//    await mongoose.connect(process.env.URI) ;
// }
// //basic api create;
// app.set("view engine","ejs");
// app.set("views",path.join(__dirname,"views"));
// app.use(express.urlencoded({extended:true}));
// app.use(methodOverride("_method"));
// app.engine('ejs',ejsMate);
// app.use(express.static(path.join(__dirname, "/public")));



// const sessionOptions ={
//     secret: "mysupersecretcode",
//     resave: false,
//     saveUninitialized: true,
//     cookie: {
//         expires: Date.now()+7*24*60*60*1000,
//         maxAge:7*24*60*60*1000,
//         httpOnly:true,
//     },
// };


// // app.get("/",(req,res)=>{
// //     res.send("Hi I am root");
// // });


// app.use(session(sessionOptions));
// app.use(flash());

// app.use(passport.initialize());
// app.use(passport.session());
// passport.use(new LocalStrategy(User.authenticate()));
// // use static serialize and deserialize of model for passport session support
// passport.serializeUser(User.serializeUser());
// passport.deserializeUser(User.deserializeUser());


// app.use((req, res, next) => {
//     res.locals.error = req.flash("error");
//     res.locals.success = req.flash("success");
//     res.locals.currUser = req.user;
//     next();
// });

// const listingRoutes = require("./routes/listing.js");
// app.use("/listings", listingRoutes);


// app.use((req, res, next) => {
//     console.log("Current User:", req.user);
//     res.locals.currUser = req.user;
//     next();
// });


// app.use((req, res, next) => {
//     res.locals.currUser = req.user;
//     next();
// });
// // app.get("/demouser", async ( req , res) => {
// //     let fakeUser = new User({
// //         email:"student1@gmail.com",
// //         username: "sigma-student"
// //     })
// //   let registeredUser= await User.register(fakeUser,"helloworld");
// // });


//  app.use("/listings",listingsRouter);
//  app.use("/listings/:id/reviews/",reviewsRouter);
//  app.use("/",userRouter);


// app.all("", (req,res,next) => {
//     next(new ExpressError(404, "Page Not Found!"));
// });

// app.use((err,req,res,next) => {
    
//     const {statusCode =500, message="some thing went wrong"}= err; // deconstructe keye hai
//     // res.status(statusCode).send(message);
//     res.status(statusCode).render("error.ejs",{message});
// });

// app.listen(8080, ()=> {
//     console.log("server is listenning to port 8080");
// });


require("dotenv").config();   // ⭐ ALWAYS TOP

const mongoose = require("mongoose");
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");

const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");

const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./Models/user.js");

const listingsRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");


// ================= DB CONNECTION =================

main()
  .then(() => console.log("✅ Connected to DB"))
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.URI);
}


// ================= VIEW ENGINE =================

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));


// ================= SESSION STORE =================

const store = MongoStore.create({
  mongoUrl: process.env.URI,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600,
});

store.on("error", (err) => {
  console.log("Mongo Session Store Error:", err);
});


// ================= SESSION =================

const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

app.use(session(sessionOptions));
app.use(flash());


// ================= PASSPORT =================

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


// ================= GLOBAL VARIABLES =================

app.use((req, res, next) => {
  console.log("Current User:", req.user);
  res.locals.currUser = req.user;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});


// ================= ROUTES =================

app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/", userRouter);


// ================= 404 HANDLER =================

app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});


// ================= ERROR HANDLER =================

app.use((err, req, res, next) => {
  const { statusCode = 500, message = "Something went wrong" } = err;
  res.status(statusCode).render("error.ejs", { message });
});


// ================= SERVER =================

app.listen(8080, () => {
  console.log("🚀 Server running on port 8080");
});