const User = require("../../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { matchedData } = require("express-validator");
const { serverError } = require("../../handler/serverError");
const { successResponse } = require("../../handler/successResponse");


exports.register = async (req, res) => {
  try {
    // console.log(req.body)
    const dataUser = matchedData(req, { location: ["body"]});
    // console.log(dataUser)
    
    const { name, email, password, role } = dataUser;
    
  // console.log(matchedData(req))


    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({success:false, message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name,
      email : email,
      password: hashedPassword,
      role: role
    });

    // res.status(201).json({ success: true, message: "User registered successfully", user})
    successResponse(res, 200, user);
  } catch (error) {
    console.error("Server Error (register):", error); 

    // return res.status(500).json({
    //   success: false,
    //   message: "Internal server error",
    //   error: error.message    
    // });
    serverError(res, error);
  }
};

exports.login = async (req, res) => {
  try {

    const data = matchedData(req,{locations:'body'})
    const { email, password } = data;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid Email" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid Password" });


    const token = jwt.sign({ id: user._id,name:user.name, role:user.role}, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });


    successResponse(res, 200, token);
  } catch (error) {
    serverError(res, error);
  }
};



// export.userName = async (req, res) => {
//   const {newName , CName} = 
// }
