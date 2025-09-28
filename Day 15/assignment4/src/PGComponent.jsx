import React from 'react';

const PGComponent = () => {
  return (
    <>
      <div className="form-group">
        <label htmlFor="pgYear">Year:</label>
        <input type="text" id="pgYear" name="pgYear" />
      </div>
      <div className="form-group">
        <label htmlFor="thesis">Thesis Subject:</label>
        <input type="text" id="thesis" name="thesis" />
      </div>
    </>
  );
};

export default PGComponent;
