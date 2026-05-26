function Step3({
  formData,
  prevStep,
  handleSubmit,
}) {
  return (
    <div className="card">
      <h2>Review Details</h2>
      <div className="review-box">
        <div className="review-item">
          <span>First Name</span>
          <p>{formData.firstName}</p>
        </div>
        <div className="review-item">
          <span>Last Name</span>
          <p>{formData.lastName}</p>
        </div>
        <div className="review-item">
          <span>Date of Birth</span>
          <p>{formData.dob}</p>
        </div>
        <div className="review-item">
          <span>Email Address</span>
          <p>{formData.email}</p>
        </div>
      </div>
      <div className="button-group">
        <button onClick={prevStep}>  Back  </button>
        <button onClick={handleSubmit}> Submit </button>
      </div>
    </div>
  );
}
export default Step3;