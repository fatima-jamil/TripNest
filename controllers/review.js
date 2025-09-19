const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");


module.exports.renderNewForm = async (req,res)=>{
    let listingId = req.params.id;
    res.render("./reviews/review.ejs",{listingId});
};

module.exports.addReview = async (req,res)=>{ 
    let listing = await Listing.findById(req.params.id);
    let new_review = new Review(req.body.review);
    new_review.author = req.user._id;
    listing.reviews.push(new_review);
    await listing.save();
    await new_review.save();
    req.flash("success", "new review added");
    let id = req.params.id;
    res.redirect("/listings/" + id);
};

module.exports.deleteReview = async (req,res)=>{
    let id = req.params.id;
    let reviewId = req.params.reviewId;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews: reviewId}})
    await Review.findByIdAndDelete(reviewId)
    req.flash("success", "review deleted");
    res.redirect("/listings/"+ id);
};