function Step1({formData,handleChange,nextStep,})
 {
  const isValid =formData.firstName && formData.lastName && formData.dob;
  return (
    <div className="card">
        <h2>Personal Information</h2>
        <div className="input-group">
          <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange}/>
        </div>
        <div className="input-group">
          <input type="text" name="lastName"  placeholder="Last Name"  value={formData.lastName}  onChange={handleChange}/>
        </div>
        <div className="input-group">
          <input type="date" name="dob" value={formData.dob} onChange={handleChange}/>
        </div>
        <button disabled={!isValid} onClick={nextStep} > Next </button>
    </div>
  );
}
export default Step1;