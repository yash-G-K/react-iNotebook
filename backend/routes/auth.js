const express = require('express');
const User = require('../models/User');
const { body , validationResult } = require('express-validator');
const router = express.Router(); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fetchuser = require('../middleware/fetchuser');

const JWT_SECRET = "a-string-secret-at-least-256-bits-long";


// Test route - GET request
// route 1 :create user using: POST "/api/auth/createuser". No login required
router.post('/createuser', [
    body('name', 'Enter a valid name').isLength({ min: 3 }),
    body('email', 'Enter a valid email').isEmail(),
    body('password', 'Password must be at least 5 characters').isLength({ min: 5 }),
] , async (req, res) => {
    // If there arre errors ,return bad request and the errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    //check whether the user with this email exists already
    let user = await User.findOne({email: req.body.email});
    if (user) {
        return res.status(400).json({ error: "User with this email already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const secpassword = await bcrypt.hash(req.body.password, salt);

    user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: secpassword,
    });

    const data = {
        user: {
            id: user.id
        }
    }
    const authToken = jwt.sign(data, JWT_SECRET);   

    res.json({authToken});
});


// route 2 :authenticate the user using: POST "/api/auth/login". No login required
router.post('/login', [
    body('email', 'Enter a valid email').isEmail(),
    body('password', 'Password cannot be blank').exists(),
] , async (req, res) => {
    // If there arre errors ,return bad request and the errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const {email, password} = req.body;
    try {
        let user = await User.findOne({email});
        if(!user){
            return res.status(400).json({error: "provide correct credentials"});
        }
        const passwordCompare = await bcrypt.compare(password, user.password);
        if(!passwordCompare){
            return res.status(400).json({error: "provide correct credentials"});
        }
        const data = {
            user: {
                id: user.id
            }
        }
        const authToken = jwt.sign(data, JWT_SECRET);
        res.json({authToken});
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

// route 3 :get loggedin user details using: POST "/api/auth/getuser". login required
router.post('/getuser', fetchuser, async (req, res) => {
try{
    const userID = req.user.id;
    const user = await User.findById(userID).select("-password");
    res.send(user);
}
    catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error");
    }
});
module.exports = router;