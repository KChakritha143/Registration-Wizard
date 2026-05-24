function Progress({ step }) {
  return (
    <div className="progress-container">
      <h3>Step {step} of 3 </h3>
      <div className="progress-bar">
        <div className="progress-fill"style={{ width: `${(step / 3) * 100}%`,}}></div>      </div>
      </div>
  );
}
export default Progress;