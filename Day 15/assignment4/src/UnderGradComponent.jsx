import React from 'react';

const UnderGradComponent = () => {
  return (
    <>
      <div className="form-group">
        <label htmlFor="ssc">SSC Score:</label>
        <input type="text" id="ssc" name="ssc" />
      </div>
      <div className="form-group">
        <label htmlFor="hsc">HSC Score:</label>
        <input type="text" id="hsc" name="hsc" />
      </div>
    </>
  );
};

export default UnderGradComponent;
