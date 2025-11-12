const UserModel = require("../models/User.js");

const ProfileFunction = async (req, res) => {
    try {
        console.log(req.user) //to access user details without making db call everytime
    res.status(200).json([
        {
            name: "name demo",
            price: 1000
        },
        {
            name: "name demo 1",
            price: 1001
        }
    ])
        
    } catch (error) {
        console.error(error,"profil func error");
        
    }
}



module.exports = {ProfileFunction};