const mongoose = require("mongoose");

const Listing = require("./models/listing.js");

const initData = require("./data.js");


main()
    .then(
        console.log("successfull")
    )
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/tripnest');
}


const init = async ()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner: "65f9c1fd754a9be4ecbb5217"}))
    await Listing.insertMany(initData.data);
    console.log("data inserted");
}
init();
