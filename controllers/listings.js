const Listing = require("../models/listing.js");


module.exports.index = async (req, res) => {
    const listings = await Listing.find();
    res.render("./listings/listings.ejs", { listings });
};

module.exports.renderNewForm = async (req, res) => {
    res.render("./listings/newListings.ejs");
};

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listings = await Listing.findById(id).populate({path: "reviews",populate:{path: "author",}}).populate("owner");
    if (!listings) {
        req.flash("error", "listing you are trying to reach does not exist");
        res.redirect("/listings");
    }
    res.render("./listings/showListings.ejs", { listings });
};

module.exports.newListing = async (req, res) => {
    let url = req.file.path;
    let filename = req.file.filename;
    const newListings = new Listing(req.body.listings);
    newListings.owner = req.user._id;
    newListings.image = {url,filename};
    await newListings.save();
    req.flash("success", "new listing created");
    res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listings = await Listing.findById(id);
    if (!listings) {
        req.flash("error", "listing you are trying to reach does not exist");
        res.redirect("/listings");
    }

    let originalImageUrl = listings.image.url;
    originalImageUrl =  originalImageUrl.replace("/upload","/upload/w_250")
    res.render("./listings/edit.ejs", { listings ,  originalImageUrl});
}; 

module.exports.editListing = async (req, res) => {

    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listings });
    if(typeof req.file !== "undefined"){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url,filename};
    await listing.save();
    }
    req.flash("success", " listing updated");
    res.redirect("/listings/" + id);
};

module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "listing deleted");
    res.redirect("/listings");
};