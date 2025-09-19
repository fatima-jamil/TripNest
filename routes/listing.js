const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingsController = require("../controllers/listings");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage })


router.route("")
    .get( wrapAsync(listingsController.index)) // all listing
    .post(isLoggedIn, upload.single('listings[image]'),validateListing, wrapAsync(listingsController.newListing)) //add new Listing
   
//add new Listing
router.get("/new", isLoggedIn, wrapAsync(listingsController.renderNewForm));

router.route("/:id")
.get( wrapAsync(listingsController.showListing)) //show listing
.put( isLoggedIn, isOwner,upload.single('listings[image]'), validateListing, wrapAsync(listingsController.editListing)) //edit listing
.delete( isLoggedIn, isOwner, wrapAsync(listingsController.deleteListing)) //delete listing

//edit listing
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingsController.renderEditForm))

module.exports = router;