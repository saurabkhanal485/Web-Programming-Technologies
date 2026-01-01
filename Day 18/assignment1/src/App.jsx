import { useState , useCallback, useEffect } from 'react'
import './App.css'

function App(){

  const [password, setPassword] =useState('');
  const [length, setLength] =useState(12); 
  const [num, setNum] =useState(false);
  const [specialChar, setSpecialchar] = useState(false);
  const generatePassword =() => {
    let characters="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(num) characters += '0123456789';
    if(specialChar) characters += '!@#$%^&*()_+';

    let  newPassword = '';

    for (let i=0; i<length;i++){
      newPassword += characters.charAt(Math.floor(Math.random() * characters.length));

    }
    setPassword(newPassword);
  }

  useEffect(()=>{
    generatePassword();
  }, [length, num, specialChar])
  


 
  return (
    <>
    <h2>Password Generator</h2>
    Enter Length of the Password : <label></label>
    <input type='number' value={length} onChange={(e) => setLength(parseInt(e.target.value))} min='1' max='32'/>
    <br/>
    <input type='checkbox' checked={num} onChange={() => setNum(!num)}/> Include Numbers
    <br/>
    <input type='checkbox' checked={specialChar} onChange={() => setSpecialchar(!specialChar)}/> Include Special characters
    <br/> 
    <div>  
    <strong>Generated Password:</strong>
    <h2>{password}</h2>  
    </div>
    </>
  )
}

export default App;


