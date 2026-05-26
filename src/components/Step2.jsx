import { useState } from "react";
function Step2({formData,handleChange,nextStep,prevStep,}) {
  const [showPassword, setShowPassword] = useState(false);
  const emailValid = formData.email.includes("@");
  const passwordValid =formData.password.length >= 8;
  const passwordsMatch =formData.password === formData.confirmPassword;

  const isValid =emailValid && passwordValid && passwordsMatch;
  return (
    <div className="card">
      <h2>Account Details</h2>
      <div className="input-group">
        <label>Email Address</label>
        <input type="email" name="email" placeholder="Enter email address" value={formData.email} onChange={handleChange}/>
      </div>
      {!emailValid && formData.email && (
        <p className="error">Invalid Email</p>
      )} 
      <div className="input-group">
        <label>Password</label>
        <input type={showPassword ? "text" : "password"} name="password" placeholder="Enter password" value={formData.password} onChange={handleChange}/>
      </div>
      {!passwordValid && formData.password && (
        <p className="error">Password must be at least 8 characters</p>
      )}
      <div className="input-group">
        <label>Confirm Password</label>
        <input type={showPassword ? "text" : "password"} name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange}/>
      </div>
      {!passwordsMatch && formData.confirmPassword && (
        <p className="error"> Passwords do not match </p>
      )}
      <div className="toggle-password">
        <input type="checkbox" onChange={() => setShowPassword(!showPassword)}/>
        <span> {showPassword ? "Hide Password" : "Show Password"}</span>
      </div>
      <div className="button-group">
        <button onClick={prevStep}> Back </button>
        <button disabled={!isValid}onClick={nextStep}> Next </button>
      </div>
    </div>
  );
}
export default Step2;