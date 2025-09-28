import './App.css';
import { useState } from 'react'; 


const toTitleCase = (str) => {
  if (!str) return '';
  return str.toLowerCase().split(' ').map(word => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(' ');
};

function InputForm() {
  const [text, setText] = useState('');
  const [caseOption, setCaseOption] = useState('lowercase');

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  const handleCaseChange = (e) => {
    setCaseOption(e.target.value);
  };

  const getTransformedText = () => {
    switch (caseOption) {
      case 'uppercase':
        return text.toUpperCase();
      case 'titlecase':
        return toTitleCase(text);
      case 'lowercase':
      default:
        return text.toLowerCase();
    }
  };

  return (
    <div>
      <h3>Enter Your Text</h3>
      <input 
        type='text' 
        id="txt"
        value={text}
        onChange={handleTextChange}
      />

      <br/><br/>
      
      <div>
        <input 
          type="radio" 
          id="lowercase" 
          name="caseOption" 
          value="lowercase" 
          checked={caseOption === 'lowercase'} 
          onChange={handleCaseChange}
        />
        <label htmlFor="lowercase">Lowercase</label>
      </div>
      <div>
        <input 
          type="radio" 
          id="uppercase" 
          name="caseOption" 
          value="uppercase" 
          checked={caseOption === 'uppercase'} 
          onChange={handleCaseChange}
        />
        <label htmlFor="uppercase">Uppercase</label>
      </div>
      <div>
        <input 
          type="radio" 
          id="titlecase" 
          name="caseOption" 
          value="titlecase" 
          checked={caseOption === 'titlecase'} 
          onChange={handleCaseChange}
        />
        <label htmlFor="titlecase">Title Case</label>
      </div>

      <br/><br/>

      <p id="p1">
        **Output:** {getTransformedText()}
      </p>
    </div>
  );
}

function App() {
  return (
    <>
      <InputForm />
    </>
  );
}

export default App;
