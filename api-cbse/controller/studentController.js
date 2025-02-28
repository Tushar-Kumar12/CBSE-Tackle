const Student = require('../models/Student')
const sendEmail =require("../utils/email.util")
const bcrypt = require('bcrypt');
const saltRound = 10;
const jwt = require('jsonwebtoken')

async function addStudent( req, res ) {
    console.log(req.body)
    try {
        const student = await Student.findOne({ email: req.body.email }); // Email ke basis par user find karo
        let hashPassword = bcrypt.hashSync(req.body.password, saltRound)
        student.password = hashPassword
        student.emailStatus=1
        student.firstName = req.body.firstName;  // Add first name
        student.lastName = req.body.lastName;    // Add last name
        student.mobileNumber = req.body.mobileNumber; // Add mobile number
        student.gender = req.body.gender;        // Add gender
        student.standard = req.body.standard;        // Add standard
        await student.save()
        res.status(200).send({ success: true, message: 'data saved' })
    } catch (err) {
        res.status(400).send({ success: false, message: 'something went wrong' })
    }
}

async function login(req,res) {
    
    try {
        const student = await Student.findOne({ email: req.body.email }); // Email ke basis par user find karo
        if (!student) {
            return res.status(404).send({ message: 'Student not found' });
        }
        else{
            const ismatch = await bcrypt.compare(req.body.password, student.password)
            if(ismatch){
                // Generate JWT Token
                const token = jwt.sign(
                    { id: student._id, email: student.email }, // Payload
                    process.env.JWT_SECRET, // Secret key
                    { expiresIn: '7d' } // Token expiration time
                );
                student.lastLogin = Date.now();
                student.status=1
                await student.save();
                res.status(200).json({ token, data:student });
            }
            else{
                return res.status(401).send({ message: 'Invalid credentials' });
            }
        }
    } catch (err) {
        res.status(400).json({  message: 'error' });
    }
}

async function checkOtp(req, res) {
    const { email, otp } = req.body; // Extract email and OTP from the request body
    try {
        // Fetch the user by email
        const student = await Student.findOne({ email });
        if (!student) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Validate OTP
        if (student.otp !== otp) {
            return res.status(400).json({ message: 'Invalid OTP' });
        }

        // Check if OTP has expired
        if (Date.now() > student.otpExpiry) {
            return res.status(400).json({ message: 'OTP has expired' });
        }

        // Clear OTP and expiry after successful verification
        student.otp = undefined;
        student.otpExpiry = undefined;
        await student.save();

        // Return success response
        return res.status(200).json({ message: 'OTP verified successfully' });
    } catch (err) {
        console.error('Error during OTP verification:', err);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function sendOtp(req,res){
    try {
        const email = req.body.email;
        const student = await Student.findOne({ email});
        if(!student){
            let student = new Student(req.body)
            await student.save();
        }
        generateOtp(email) 
        res.status(200).json({ message: 'otp sent successfully ' });
    } catch (error) {
        res.status(400).json({ message: 'server error'});
    }
}

async function savePassword(req,res){
   try {
        const student = await Student.findOne({ email: req.body.email }); // Email ke basis par user find karo
        let hashPassword = bcrypt.hashSync(req.body.newPassword, saltRound)
        student.password= hashPassword
        await student.save()
        res.status(200).json({ message: 'save success'});
   } catch (error) {
        res.status(400).json({ message: 'server error'});
   }
}

async function generateOtp(email){
    const otp = Math.floor(100000 + Math.random() * 900000); // Random 6-digit number
            
            await Student.updateOne(
                { email }, 
                { otp, otpExpiry: Date.now() + 5 * 60 * 1000 } // 5 minutes expiry
            );
            // Step 3: Send OTP via email
            const subject = 'Your OTP for Verification';
            const body = `<p>Your OTP is: <strong>${otp}</strong></p>
                        <p>This OTP is valid for 5 minutes.</p>`;
            await sendEmail(email, subject, body);

            console.log(`OTP sent to ${email}`);
}


// admin side page controller logics
//__________________________________________________________________________________________

async function getUsers(req, res) {
    try {
        // Get the search term, page, and limit from the query params
        const searchTerm = req.query.search || ''; // Default to empty string if no search term provided
        const page = parseInt(req.query.page) || 1; // Default to page 1 if not provided
        const limit = parseInt(req.query.limit) || 10; // Default to 10 items per page if not provided

        // Calculate the number of documents to skip based on the page and limit
        const skip = (page - 1) * limit;

        // Build the search query to find users by email (case-insensitive)
        const query = searchTerm ? { email: new RegExp(searchTerm, 'i') } : {}; 

        // Fetch users from the database with pagination
        const students = await Student.find(query)
            .skip(skip) // Skip records based on the page and limit
            .limit(limit) // Limit the number of records per page
            .sort('-created_at'); // Sort by created_at in descending order

        // Get the total count of students to calculate total pages
        const totalStudents = await Student.countDocuments(query);

        // Calculate the total number of pages
        const totalPages = Math.ceil(totalStudents / limit);

        // Return the data along with pagination information
        return res.status(200).json({
            success: true,
            data: students,
            totalPages: totalPages,
            currentPage: page,
            totalStudents: totalStudents,
        });

    } catch (err) {
        console.error("Error fetching users:", err); // Log the error for debugging

        // Send error response if something goes wrong
        return res.status(500).json({ success: false, message: 'Something went wrong while fetching users' });
    }
}

const disableUser = async (req, res) => {
    try {
        const { id } = req.params; // Get student ID from route params
        const { status } = req.body; // Get the new status from request body

        // Validate the status input (ensure it's 1 or 2)
        if (![1, 2].includes(status)) {
            return res.status(400).json({ message: "Invalid status value. Use 1 for Active, 2 for Disabled." });
        }

        // Find the student by ID and update the status
        const result = await Student.findByIdAndUpdate(
            id,
            { status: status }, // Update 'status'
            { new: true } // Return the updated document
        );

        // If no student is found, return a 404 error
        if (!result) {
            return res.status(404).json({ message: "Student not found" });
        }

        // Respond with success message and updated data
        res.status(200).json({
            message: `Student status updated to ${status === 1 ? "Active" : "Disabled"}`,
            data: result,
        });
    } catch (error) {
        // Handle server errors
        res.status(500).json({
            message: "Failed to update student status",
            error: error.message,
        });
    }
};

module.exports ={
    addStudent,
    login,
    checkOtp,
    sendOtp, 
    savePassword,
    //admin functions 
    getUsers,
    disableUser,
}