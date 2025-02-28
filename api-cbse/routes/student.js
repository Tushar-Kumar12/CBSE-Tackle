const express = require('express')
const bodyParser = require('body-parser')
const router = express.Router()
const studentController = require('../controller/studentController')
const authenticateToken = require('../middleware/authenticateToken')
router.use(bodyParser.json())
router.use(bodyParser.urlencoded({
    extended: false
}))
router.use(express.urlencoded({extended: false}))

router.get('/protected', authenticateToken, (req, res) => {
    res.status(200).json({ message: 'This is protected data', user: req.user });
});

router.post('/refresh-token', authenticateToken, (req, res) => {
    const refreshedToken = jwt.sign(
      { id: req.user.id, email: req.user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    res.status(200).json({ token: refreshedToken });
}); 

router.get('/auth/verify', authenticateToken, (req, res) => {
    // If token is valid, `req.user` will contain user data
    res.status(200).json({ status: true}); // Respond with user data
  });

router.post('/add/student', ( req, res ) => {
    studentController.addStudent(req,res)
})

router.post('/login', ( req, res )=> {   
    studentController.login(req, res)   
})

router.post('/check/otp', (req, res) => {
    studentController.checkOtp(req,res)
});

router.post('/send/otp', (req, res) => {
    studentController.sendOtp(req,res)
});

router.post('/save/password', (req, res) => {
    studentController.savePassword(req,res)
});

// admin side page routes logics
//__________________________________________________________________________________________

router.get('/students', (req, res)=> {
    studentController.getUsers(req, res)
})

router.patch('/students/toggle-status/:id', (req, res)=> {
    studentController.disableUser(req, res)
})

module.exports = router