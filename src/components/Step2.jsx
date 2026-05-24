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
      <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange}/>
      {!emailValid && formData.email && (
        <p className="error">Invalid Email</p>
      )} 
      <input type={showPassword ? "text" : "password"} name="password" placeholder="Password" value={formData.password} onChange={handleChange} />
      {!passwordValid && formData.password && (
        <p className="error">Password must be at least 8 characters</p>
      )}
      <input type={showPassword ? "text" : "password"} name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange}/>
      {!passwordsMatch && formData.confirmPassword && (
        <p className="error"> Passwords do not match </p>
      )}
      <button onClick={() => setShowPassword(!showPassword) }>
        {showPassword ? "Hide Password": "Show Password"}
      </button>
      <div className="button-group">
        <button onClick={prevStep}> Back </button>
        <button disabled={!isValid}onClick={nextStep}> Next </button>
      </div>
    </div>
  );
}
export default Step2;