import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';




import Factorial from './Factorial.js';

import ConditionalCalculator from './ConditionCalc.js';


import reportWebVitals from './reportWebVitals';
import Calculator from './Calculator.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
  <Factorial number="5"/>
  <ConditionalCalculator num1="2" num2="3" operation="add"/>
  <Calculator num1="2" num2="4"/>
  </>
)

  
   
      

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

