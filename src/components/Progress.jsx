function Progress({ step }) {

  return (
    <div className="progress-container">
      <div className="step-indicator">
        <div className={`step-circle ${step >= 1 ? "active" : ""}`}>  1 </div>
        <div className="step-line"></div>
        <div className={`step-circle ${step >= 2 ? "active" : ""}`}> 2  </div>
        <div className="step-line"></div>
        <div className={`step-circle ${step >= 3 ? "active" : ""}`}>  3   </div>
      </div>
      <div className="progress-header">
        <p className="progress-text"> Step {step} of 3 </p>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${(step / 3) * 100}%`, }} ></div>
      </div>
    </div>
  );
}
export default Progress;