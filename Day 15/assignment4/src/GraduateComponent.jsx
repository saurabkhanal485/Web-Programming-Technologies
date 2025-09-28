import React from 'react';

const GraduateComponent = () => {
  return (
    <>
      <div className="form-group">
        <label htmlFor="degree">Degree:</label>
        <input type="text" id="degree" name="degree" />
      </div>
      <div className="form-group">
        <label htmlFor="gradYear">Graduation Year:</label>
        <input type="text" id="gradYear" name="gradYear" />
      </div>
      <div className="form-group">
        <label htmlFor="finalScore">Final Year Score:</label>
        <input type="text" id="finalScore" name="finalScore" />
      </div>
      <div className="form-group">
        <label htmlFor="university">University:</label>
        <input type="text" id="university" name="university" />
      </div>
    </>
  );
};

export default GraduateComponent;
