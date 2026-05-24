function Step3({formData,prevStep,handleSubmit,}) {
  return (
    <div className="card">
      <h2>Review Details</h2>
      <div className="review-item">
        <strong>First Name:</strong>
        <p>{formData.firstName}</p>
      </div>
      <div className="review-item">
        <strong>Last Name:</strong>
        <p>{formData.lastName}</p>
      </div>
      <div className="review-item">
        <strong>Date of Birth:</strong>
        <p>{formData.dob}</p>
      </div>
      <div className="review-item">
        <strong>Email:</strong>
        <p>{formData.email}</p>
      </div>
      <div className="button-group">
        <button onClick={prevStep}>Back </button>
        <button onClick={handleSubmit}> Submit</button>
      </div>
    </div>
  );
}
export default Step3;