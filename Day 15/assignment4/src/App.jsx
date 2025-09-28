import { useState } from 'react';
import './App.css';
import GraduateComponent from './GraduateComponent';
import PGComponent from './PGComponent';
import UnderGradComponent from './UnderGradComponent';

function App() {
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    educationLevel: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const renderEducationDetails = () => {
    switch (userData.educationLevel) {
      case 'Graduate':
        return <GraduateComponent />;
      case 'PG':
        return <PGComponent />;
      case 'UnderGrad':
        return <UnderGradComponent />;
      default:
        return null;
    }
  };

  return (
    <div className="form-container">
      <h1>User Details Form</h1>
      <form>
        <div className="form-field">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={userData.name}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-field">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={userData.email}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-field">
          <label>Education Level:</label>
          <select
            name="educationLevel"
            value={userData.educationLevel}
            onChange={handleInputChange}
          >
            <option value="">--Select an option--</option>
            <option value="Graduate">Graduate</option>
            <option value="PG">PG</option>
            <option value="UnderGrad">UnderGrad</option>
          </select>
        </div>
        
        {renderEducationDetails()}
        
      </form>
    </div>
  );
}

export default App;
