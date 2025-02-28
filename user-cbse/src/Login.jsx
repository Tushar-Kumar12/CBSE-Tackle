import { useState, useEffect } from "react";
import { MDBContainer, MDBRow, MDBCol, MDBCard, MDBCardBody, MDBCheckbox,MDBInput,} from "mdb-react-ui-kit";
import { Button, Col, Modal, Row } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // Font Awesome Icons
import Spinner from './spinner/spinner.jsx'; // Import the spinner component
import Cookies from "js-cookie";

// eslint-disable-next-line react/prop-types
function Login({showModal, setShowModal}) {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // State to toggle password visibility
  const [showNewPassword, setShowNewPassword] = useState(false); // Toggle for New Password
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // Toggle for Confirm Password
  const [show, setShow] = useState(showModal);
  const [Login, setLogin] = useState(true);
  const [signup, setSignup] = useState(false);
  const [otp, setOtp] = useState(false);
  const [emailModel, setEmailModel] = useState(false);
  const [forgetPassword, setForgetPassword] = useState(false);
  const [otpvalue, setOtpValue] = useState(0);
  const [valuePass, setValuePass] = useState(0);
  const [title, setTitle] = useState("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [validationErrors, setValidationErrors] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  // const [isVerifyButtonEnabled, setIsVerifyButtonEnabled] = useState(false);
  const [checkBack, setCheckBack ] = useState('')
  const [globalError, setGlobalError] = useState('');

  // const [errorMessage, setErrorMessage] = useState(""); // Error message state
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    standard: "",
    gender: "",
    email: "",
    mobileNumber: "",
    password: "",
  });
  
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
    setValidationErrors((prev) => ({
      ...prev,
      [name]: "", // Remove error message for the current field
    }));
  }
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword); // Toggle the visibility of password
  };

  const toggleNewPasswordVisibility = () => {
    setShowNewPassword(!showNewPassword); // Toggle visibility for new password
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword); // Toggle visibility for confirm password
  };

  const handleClose = () => {
    setShow(false);
    setShowModal(false)
  };

  const showSignUpModal = () => {
    setLogin(false);
    setSignup(true)
    setTitle("Sign Up");
  };

  const showLogInModal = () => {
    setLogin(true);
    setSignup(false)
    setTitle("Login");
  };

  useEffect(() => {
    localStorage.setItem("jwtToken", null);
    const token = localStorage.getItem("jwtToken") || sessionStorage.getItem("jwtToken");
  
    if (!token) {
     navigate("/interface/nav"); // Redirect to dashboard page
    } else {
      setLogin(true); // No token found, show login page
      setTitle('Login'); // Show login title
      setSignup(false)
    }
  }, [navigate]);
  

  // Handle Remember Me checkbox toggle
  const handleRememberMeChange = () => {
    setRememberMe(!rememberMe);
  };

  const handleLogin = () => {
    const data = { email, password };
    setLoading(true);
  
    axios
      .post("http://localhost:3002/login", data)
      .then(async (res) => {
        const token = res.data.token;
  
        // Save token in cookies
        Cookies.set("jwtToken", token, {
          expires: rememberMe ? 7 : 2 / 1440, // 7 days if Remember Me is checked, else 2 minutes
          secure: true, // Ensures the cookie is only sent over HTTPS
          sameSite: "Strict", // Prevents CSRF attacks
        });
        
        Cookies.set("firstName", res.data.data.firstName, {
          expires: rememberMe ? 7 : 2/1440, // 7 days if Remember Me is checked, else 1 day
          secure: true, // Ensures the cookie is only sent over HTTPS
          sameSite: "Strict", // Prevents CSRF attacks
        });
        Cookies.set("profilePic", res.data.data.profilePic, {
          expires: rememberMe ? 7 : 2/1440, // 7 days if Remember Me is checked, else 1 day
          secure: true, // Ensures the cookie is only sent over HTTPS
          sameSite: "Strict", // Prevents CSRF attacks
        });
  
        // Set Authorization header for future requests
        axios.defaults.headers["Authorization"] = `Bearer ${token}`;
  
        setLoading(false);
        navigate("/interface/nav"); // Navigate to the next page (dashboard)
      })
      .catch((err) => {
        setLoading(false);
        alert("Login failed. Please check your credentials.");
        console.error("Login Error: ", err);
      });
  };
  
  const addStudent = () => {
    const errors = {};
    let hasErrors = false;

    // Validate fields
    if (!user.firstName) errors.firstName = "This field is required.";
    if (!user.standard) errors.standard = "This field is required.";
    if (!user.gender) errors.gender = "This field is required.";
    if (!user.email) errors.email = "This field is required.";
    if (!user.mobileNumber) errors.mobileNumber = "This field is required.";
    if (!user.password) errors.password = "This field is required.";

    // Mobile number validation - must be 10 digits
    const mobileNumberRegex = /^\d{10}$/;
    if (user.mobileNumber && !mobileNumberRegex.test(user.mobileNumber)) {
        errors.mobileNumber = "Mobile number must be 10 digits.";
        alert('Mobile number must be 10 digits.')
    }

    if (user.password && user.password.length < 6) {
      errors.password = "Password must contain at least 6 characters.";
      alert('Password must contain at least 6 characters.')
  }

    // Check if there are any errors
    hasErrors = Object.keys(errors).length > 0;

    if (hasErrors) {
        setValidationErrors(errors); // Set specific field errors
        setGlobalError("Please fill all the required fields."); // Set global error
        return;
    }

    // Reset errors
    setValidationErrors({});
    setGlobalError("");
    setLoading(true);

    // API call
    axios
      .post("http://localhost:3002/add/student", user)
      .then(async (res) => {
        await delay(1000); // 1 seconds delay
        setLoading(false);
        if (res.data.success) {
          setLogin(true);
          setSignup(false);
          setTitle("Login");
        }
      })
      .catch((err) => {
        setLoading(false);
        alert(err.response?.data?.message || "Signup failed.");
      });
};

  
  const putOtp = () => {
    if (otpvalue === 0) {
      alert("Please enter OTP");
      return;
    }
    const dataOtp = {
      email,
      otp: otpvalue,
    };
    setLoading(true)

    axios
      .post("http://localhost:3002/check/otp", dataOtp, {
        headers: {
          // eslint-disable-next-line no-undef
          Authorization: `Bearer ${jwtToken}`,
        }
      })
      .then(async () => {
        await delay(2000); // 2 seconds delay
        setLoading(false)
        if (valuePass === 0) {
          setIsOtpVerified(true)
        } else if (valuePass === 1) {
          setOtp(false);
          setCheckBack('OTP Verification')
          setForgetPassword(true);
          setTitle("Reset Password");
          setValuePass(0);
        }
      })
      .catch((err) => {
        alert(err.response?.data?.message || "OTP verification failed. Please try again.");
        console.error("OTP Verification Error: ", err);
      });
  };

   const OtpPass = () => {
    if (otpvalue === 0) {
      alert("Please enter OTP");
      return;
    }
    const dataOtp = {
      email,
      otp: otpvalue,
    };
    alert(email)
    setLoading(true)

    axios
      .post("http://localhost:3002/check/otp", dataOtp, {
      })
      .then(async () => {
        await delay(2000); // 2 seconds delay
        setLoading(false)
        setIsOtpVerified(true)
      })
      .catch((err) => {
        alert(err.response?.data?.message || "OTP verification failed. Please try again.");
        console.error("OTP Verification Error: ", err);
      });
  };

  function emailMod() {
    // Regular Expression for validating email
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      console.log(email); // For debugging
      alert("Invalid email ");
      return false; // Stop execution if email is invalid
    }
    
    alert("OTP sent to your Email for reset password. Please verify it.");
  
    // Prepare payload with email
    const dataEmail = { email: email };
    console.log(dataEmail)
    // Set loading state
    setLoading(true);
  
    // Send OTP verification request to backend
    axios
      .post("http://localhost:3002/send/otp", dataEmail)
      .then(async (response) => {
        await delay(500); // 0.5 seconds delay
        setCheckBack("Email");
        setLoading(false);
        console.log("OTP sent successfully:", response.data);
        setEmailModel(false);
        setValuePass(1)
        setOtp(true);
        setTitle("OTP Verification");
      })
      .catch((err) => {
        setLoading(false); // Ensure loading is stopped on error
        alert(err.response?.data?.message || "An error occurred!");
      });
  
    return true; // Indicate the function was executed successfully
  }  
  
  function sendOtpOnEmail() {
    // Regular Expression for validating email
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      console.log(email); // For debugging
      alert("Invalid email");
      return false; // Stop execution if email is invalid
    }
    
    alert("OTP sent to your Email. Please verify it.");
  
    // Show OTP input
    setShowOtpInput(true);
    setEmail(user.email)
  
    // Prepare payload with email
    const dataEmail = { email: user.email };
    console.log(dataEmail)
    // Set loading state
    setLoading(true);
  
    // Send OTP verification request to backend
    axios
      .post("http://localhost:3002/send/otp", dataEmail)
      .then(async (response) => {
        await delay(500); // 0.5 seconds delay
        setLoading(false);
        
        console.log("OTP sent successfully:", response.data);
      })
      .catch((err) => {
        setLoading(false); // Ensure loading is stopped on error
        alert(err.response?.data?.message || "An error occurred!");
      });
  
    return true; // Indicate the function was executed successfully
  }  
  
  async function forgetPass(){
    setLoading(true)
    await delay(500); // 0.5 seconds delay
    setLoading(false)
    setCheckBack('Login')
    setEmailModel(true);
    setEmail('')
    setLogin(false)
    setTitle("Email");
  }
  
  const resetPassword = () => {
    if (newPassword === "" || confirmPassword === "") {
      alert("Please enter all fields");
      return;
    }
    if ((newPassword && newPassword.length < 6)||(confirmPassword && confirmPassword.length < 6)) {
      alert('Password must contain at least 6 characters.')
      return
  }
    if (newPassword === confirmPassword) {
      const data = {
        email,
        newPassword,
      };
      setLoading(true)

      axios
        .post("http://localhost:3002/save/password", data, {
          headers: {
            // eslint-disable-next-line no-undef
            Authorization: `Bearer ${jwtToken}`,
          }
        })
        .then(async () => {
          await delay(1000); // 1 seconds delay
          setLoading(false)
          alert("Password reset successfully");
          setLogin(true);
          setTitle("Login");
          setForgetPassword(false);
        })
        .catch((err) => {
          alert(err.response?.data?.message || "Password reset failed.");
          console.error("Password Reset Error: ", err);
        });
    } else {
      alert("Password does not match");
    }
  }

  function goBack(){
    setTitle(checkBack)
    if(checkBack==='Email'){
      setOtp(false)
      setEmailModel(true)
      setEmail('')
      setCheckBack('Login')
    }
    if(checkBack=='OTP Verification'){
      setForgetPassword(false)
      setOtp(true)
      setOtpValue(0)
      setCheckBack('Email')
    }
  }
  //ye 3 second delay hoga
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  return (
    <>
      <Modal 
  show={show} 
  onHide={handleClose} 
  sm={16}
>
        <Modal.Header closeButton>
          <Modal.Title>{title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>

        {Login && (
          <MDBContainer fluid style={{ height: "60vh", width: "90%" }}>
            <MDBRow>
              <MDBCol>
                <MDBCardBody>
                  {loading && (
                    <Spinner />  
                  )}
                  <p className="text-black-50 mb-3">Please enter your login and password!</p>

                  {/* Email Input */}
                  <label htmlFor="email" className="form-label">
                    Email Address 
                    <span style={{ color: "red", fontWeight: "bold" }}>*</span>
                  </label>
                  <MDBInput wrapperClass="mb-2 w-100" type="email" size="lg" value={email} onChange={(e) => setEmail(e.target.value)} required/>

                  {/* Password Input */}
                  <label htmlFor="password" className="form-label">
                    Password 
                    <span style={{ color: "red", fontWeight: "bold" }}>*</span>
                  </label>
                  <MDBInput wrapperClass="mb-2 w-100" type="password" size="lg" value={password} onChange={(e) => setPassword(e.target.value)} required/>

                  {/* Remember Me and Forget Password */}
                  <Row>
                    <Col>
                      <MDBCheckbox name="flexCheck" id="flexCheckDefault" className="mb-4" label="Remember password" checked={rememberMe} onChange={handleRememberMeChange} />
                    </Col>
                    <Col>
                      <span style={{ color: "blue", cursor: "pointer", marginLeft: "33%" }} onClick={forgetPass}>
                        Forget password?
                      </span>
                    </Col>
                  </Row>

                  {/* Login Button */}
                  <Button size="lg" onClick={handleLogin} className="mb-2" style={{ backgroundColor: "dodgerblue", padding: "6px 30px", fontSize: "16px", marginTop: "7px",}}>Login</Button>

                  {/* Sign-Up Link */}
                  <div className="d-flex justify-content-between mt-2">
                    <span style={{ color: "black" }}>Don&#39;t have an Account?</span>
                    <span style={{ color: "blue", cursor: "pointer", marginRight: "43%", }} onClick={showSignUpModal}> Sign up</span>
                  </div>
                </MDBCardBody>
              </MDBCol>
            </MDBRow>
          </MDBContainer>
        )}

          {/* signup */}
          {signup && (
            <MDBContainer
              fluid
              style={{
                height: "80vh",
                width: "90%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "center",
                overflow: "auto",
                padding: "10px",
                boxSizing: "border-box",
              }}
            >
              <MDBCard className="rounded-3 border-0" style={{ height: "50%" }}>
                
                {loading &&  <Spinner /> }
                {globalError && <div className="text-danger text-center mb-0">{globalError}</div>}

                <MDBCardBody>
                  <MDBRow>
                    <MDBCol>
                      {/* First Name */}
                      <label htmlFor="firstName" className="form-label">
                        First Name{" "}
                        <span style={{ color: "red", fontWeight: "bold" }}>*</span>
                      </label>
                      <MDBInput
                        value={user.firstName}
                        wrapperClass="mb-3"
                        id="firstName"
                        name="firstName"
                        type="text"
                        onChange={handleChange}
                        className={validationErrors.firstName ? "is-invalid" : ""}
                      />
                    </MDBCol>

                    <MDBCol>
                      {/* Last Name */}
                      <label htmlFor="lastName" className="form-label">
                        Last Name
                      </label>
                      <MDBInput
                        wrapperClass="mb-3"
                        name="lastName"
                        value={user.lastName}
                        type="text"
                        onChange={handleChange}
                        className={validationErrors.lastName ? "is-invalid" : ""}
                      />
                    </MDBCol>
                  </MDBRow>

                  <MDBRow>
                    <MDBCol>
                      {/* Standard */}
                      <label htmlFor="standard" className="form-label">
                        Standard{" "}
                        <span style={{ color: "red", fontWeight: "bold" }}>*</span>
                      </label>
                      <select
                        className={`form-select mb-3 ${validationErrors.standard ? "is-invalid" : ""}`}
                        name="standard"
                        value={user.standard}
                        onChange={handleChange}
                      >
                        <option value="" disabled>Select Standard</option>
                        <option value="Class 9">Class 9</option>
                        <option value="Class 10">Class 10</option>
                        <option value="Class 11">Class 11</option>
                        <option value="Class 12">Class 12</option>
                      </select>
                    </MDBCol>

                    <MDBCol>
                      {/* Gender */}
                      <label htmlFor="gender" className="form-label">
                        Gender{" "}
                        <span style={{ color: "red", fontWeight: "bold" }}>*</span>
                      </label>
                      <select
                        className={`form-select mb-3 ${validationErrors.gender ? "is-invalid" : ""}`}
                        name="gender"
                        value={user.gender}
                        onChange={handleChange}
                      >
                        <option value="" disabled>Select Gender</option>
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                      </select>
                    </MDBCol>
                  </MDBRow>

                  <MDBRow>
                    <MDBCol>
                      {/* Email */}
                      <label htmlFor="email" className="form-label">
                        Email{" "}
                        <span style={{ color: "red", fontWeight: "bold" }}>*</span>
                      </label>
                      <MDBInput
                        wrapperClass="mb-3"
                        name="email"
                        value={user.email}
                        type="email"
                        onChange={handleChange}
                        className={validationErrors.email ? "is-invalid" : ""}
                        disabled={isOtpVerified} // Disable email input after OTP is verified
                      />
                    </MDBCol>
                  </MDBRow>

                  {/* Conditionally render Verify Email Button */}
                  {user.email && !isOtpVerified && (
                    <Button
                      style={{
                        backgroundColor: "green",
                        color: "white",
                        padding: "4px 12px",
                        fontSize: "12px",
                        marginBottom: "10px",
                        marginLeft: "10px",
                        marginTop: "-10px",
                        textAlign: "left",
                        alignSelf: "flex-start",
                        width: "auto",
                      }}
                      onClick={sendOtpOnEmail}
                    >
                      Verify Email
                    </Button>
                  )}

                  {showOtpInput && !isOtpVerified && (
                    <div>
                      {/* OTP Input */}
                      <label htmlFor="otp" className="form-label">
                        Enter OTP{" "}
                        <span style={{ color: "red", fontWeight: "bold" }}>*</span>
                      </label>
                      <MDBInput
                        wrapperClass="mb-3"
                        name="otp"
                        type="text"
                        onChange={(e) => setOtpValue(e.target.value)}
                      />
                      {/* Verify OTP Button */}
                  {!isOtpVerified && (
                    <Button
                      style={{
                        backgroundColor: "blue",
                        color: "white",
                        padding: "4px 12px",
                        fontSize: "12px",
                        marginBottom: "10px",
                        marginLeft: "10px",
                        marginTop: "-10px",
                        textAlign: "left",
                        alignSelf: "flex-start",
                        width: "auto",
                      }}
                      onClick={OtpPass}
                    >
                      Verify OTP
                    </Button>
                  )}
                    </div>
                  )}

                  
                  <Row>
                  {/* Mobile Number */}
                  <label htmlFor="mobileNumber" className="form-label">
                    Mobile Number{" "}
                    <span style={{ color: "red", fontWeight: "bold" }}>*</span>
                  </label>
                  <MDBInput
                    wrapperClass="mb-3"
                    name="mobileNumber"
                    value={user.mobileNumber}
                    type="number"
                    onChange={handleChange}
                    className={validationErrors.mobileNumber ? "is-invalid" : ""}
                  />
                  </Row>

                {/* Password */}
                <label htmlFor="password" className="form-label">
                  Password{" "}
                  <span style={{ color: "red", fontWeight: "bold" }}>*</span>
                </label>
                <div className="input-group mb-3 position-relative" style={{ width: '100%' }}>
                  <MDBInput
                    wrapperClass="mb-3"
                    name="password"
                    value={user.password}
                    type={showPassword ? "text" : "password"} // Toggle between text and password type
                    onChange={handleChange}
                    className={validationErrors.password ? "is-invalid" : ""}
                    style={{ width: '170%' }} // Ensure input takes full width
                  />
                  <span
                    onClick={togglePasswordVisibility}
                    style={{
                      cursor: "pointer",
                      position: "absolute",
                      right: "10px",
                      top: "35%",
                      transform: "translateY(-50%)", // Center the icon vertically
                      fontSize: "20px",
                    }}
                  >
                    {showPassword ?<FaEye size={20} /> : <FaEyeSlash size={20} /> } {/* Eye icon to toggle password visibility */}
                  </span>
                </div>
                  {/* Signup Button */}
                  <Button
                    style={{
                      backgroundColor: "dodgerblue",
                      padding: "6px 30px",
                      fontSize: "16px",
                      height: "auto",
                    }}
                    onClick={addStudent}
                    disabled={!isOtpVerified}
                  >
                    Signup
                  </Button>

                  {/* Login Redirect */}
                  <div className="d-flex justify-content-between mt-3">
                    <span style={{ color: "black" }}>Already have an account?</span>
                    <span
                      style={{
                        color: "blue",
                        cursor: "pointer",
                        marginRight: "36%",
                      }}
                      onClick={showLogInModal}
                    >
                      Login
                    </span>
                  </div>
                </MDBCardBody>
              </MDBCard>
            </MDBContainer>
          )}

          {otp && (
            <MDBContainer
              fluid
              className="d-flex justify-content-center align-items-center"
              style={{ height: "44vh", width: "100%" }}
            >
                <MDBCardBody className="p-4">
                  {/* Title */}
                  <p className="text-muted text-center mb-3">
                    An OTP has been sent to your email. Please enter it below.
                  </p>
                  {/* OTP Input */}
                  <label htmlFor="otpInput" className="form-label">
                    Enter OTP{" "}
                    <span style={{ color: "red", fontWeight: "bold" }}>*</span>
                  </label>
                  

                  {/* Loading Spinner */}
                  {loading && (
                    // eslint-disable-next-line no-undef
                    <div style={spinnerStyle} className="mb-3" aria-live="polite"></div>
                  )}
                  <MDBInput
                    wrapperClass="mb-3"
                    id="otpInput"
                    name="otpInput"
                    type="text"
                    placeholder="Enter OTP"
                    maxLength="6"
                    onChange={(e) => setOtpValue(e.target.value)}
                  />
                  {/* Resend OTP Section */}
                  <div className="text-center mb-4">
                    <p className="text-muted">
                      Didn’t receive the OTP?{" "}
                      <span
                        role="button"
                        tabIndex="0"
                        className="text-primary  text-decoration-underline"
                        style={{ cursor: "pointer" }}
                        onClick={emailMod}
                      >
                        Resend OTP
                      </span>
                    </p>
                  </div>
                  {/* Action Buttons */}
                  <div className="d-flex justify-content-between mt-4">
                    <Button
                      className="btn-secondary"
                      style={{
                        backgroundColor: "dodgerblue",
                        padding: "8px 30px",
                        fontSize: "16px",
                        height: "auto",
                        borderRadius: "5px",
                        color: "white",
                      }}
                      onClick={goBack}
                    >
                       Back
                    </Button>
                    <Button
                      className="btn-primary"
                      style={{
                        backgroundColor: "dodgerblue",
                        padding: "8px 20px",
                        fontSize: "16px",
                        height: "auto",
                        borderRadius: "5px",
                        color: "white",
                      }}
                      onClick={putOtp}
                    >
                      Verify OTP 
                    </Button>
                  </div>
                </MDBCardBody>
            </MDBContainer>
          )}

          {emailModel && (
            <MDBContainer fluid style={{ height: "47vh", width: "80%" }}>
              <MDBCard className="rounded-3 border-0" style={{ height: "50%", maxWidth: "400px", margin: "auto" }}>
              
              {loading && (
                 <Spinner /> 
              )}
                <MDBCardBody>
                  <h5 className="text-center mb-4">Reset Your Password</h5>
                  <p className="text-muted text-center">
                    Enter your registered email to reset a password.
                  </p>
                  <label htmlFor="email" className="form-label">
                      Email <span style={{ color: "red" , fontWeight:'bold'}} required>*</span>
                    </label>
                    
                  {/* Email Input */}
                  <MDBInput
                    wrapperClass="mb-3"
                    id="emailInput"
                    name="emailModel"
                    type="email" // Changed to "email" for better validation
                    placeholder="Enter Email"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  
                  <div className="d-flex justify-content-between mt-4">
                    <Button
                      className="btn-secondary"
                      style={{
                        backgroundColor: "dodgerblue",
                        padding: "8px 30px",
                        fontSize: "16px",
                        height: "auto",
                        borderRadius: "5px",
                        color: "white",
                      }}
                      onClick={goBack}
                    >
                       Back
                    </Button>
                    <Button
                      style={{
                        backgroundColor: "dodgerblue",
                        padding: "8px 30px",
                        fontSize: "16px",
                        height: "auto",
                        borderRadius: "5px",
                        color: "white",
                      }}
                      onClick={emailMod}
                    >
                      Next
                    </Button>
                  </div>
                </MDBCardBody>
              </MDBCard>
            </MDBContainer>
          )}
          {forgetPassword && (
          <MDBContainer fluid style={{ height: "65vh", width: "87%" }}>
            <MDBCard className="rounded-3 border-0" style={{ height: "70%", maxWidth: "400px", margin: "auto" }}>
            {loading && (
               <Spinner /> 
            )}
              <MDBCardBody>
                <h5 className="text-center mb-4">Reset Password</h5>
                <p className="text-muted text-center">
                  Please enter your new password and confirm it below.
                </p>
                {/* New Password */}
      <label htmlFor="newPassword" className="form-label">
        New Password{" "}
        <span style={{ color: "red", fontWeight: "bold" }}>*</span>
      </label>
      <div className="input-group mb-3 position-relative">
        <MDBInput
          wrapperClass="mb-3"
          id="newPassword"
          name="newPassword"
          type={showNewPassword ? "text" : "password"} // Toggle between text and password type
          placeholder="Enter New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className={validationErrors.newPassword ? "is-invalid" : ""}
          style={{ width: '170%' }} // Ensure input takes full width
        />
        <span
          onClick={toggleNewPasswordVisibility}
          style={{
            cursor: "pointer",
            position: "absolute",
            right: "5px",
            top: "35%",
            transform: "translateY(-50%)", // Center the icon vertically
            fontSize: "20px",
          }}
        >
          {showNewPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} /> } {/* Eye icon to toggle password visibility */}
        </span>
      </div>

      {/* Confirm Password */}
      <label htmlFor="confirmPassword" className="form-label">
        Confirm Password{" "}
        <span style={{ color: "red", fontWeight: "bold" }}>*</span>
      </label>
      <div className="input-group mb-3 position-relative">
        <MDBInput
          wrapperClass="mb-3"
          id="confirmPassword"
          name="confirmPassword"
          type={showConfirmPassword ? "text" : "password"} // Toggle between text and password type
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className={validationErrors.confirmPassword ? "is-invalid" : ""}
          style={{ width: '170%' }} // Ensure input takes full width
        />
        <span
          onClick={toggleConfirmPasswordVisibility}
          style={{
            cursor: "pointer",
            position: "absolute",
            right: "5px",
            top: "35%",
            transform: "translateY(-50%)", // Center the icon vertically
            fontSize: "20px",
          }}
        >
          {showConfirmPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} /> } {/* Eye icon to toggle password visibility */}
        </span>
      </div>
                  <div className="d-flex justify-content-between mt-2">
                    <Button
                      className="btn-secondary"
                      style={{
                        backgroundColor: "dodgerblue",
                        padding: "8px 30px",
                        fontSize: "16px",
                        height: "auto",
                        borderRadius: "5px",
                        color: "white",
                      }}
                      onClick={goBack}
                    >
                       Back
                    </Button>
                  <Button
                    style={{
                      backgroundColor: "dodgerblue",
                      padding: "8px 30px",
                      fontSize: "16px",
                      height: "auto",
                      borderRadius: "5px",
                      color: "white",
                    }}
                    onClick={resetPassword}
                  >
                    Reset
                  </Button>
                </div>
              </MDBCardBody>
            </MDBCard>
          </MDBContainer>
        )}
        </Modal.Body>
      </Modal>
    </>
  );
}

export default Login;
