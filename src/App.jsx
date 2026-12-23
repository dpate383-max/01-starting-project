import { useState } from 'react';
import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import Results from './components/Results.jsx';

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 5
  });

  function handleChange(inputName, value) {
    setUserInput({
      ...userInput,
      [inputName]: Number(value)
    });
  }

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      {userInput.duration >= 1 && Number.isInteger(userInput.duration) ? (
  <Results userInput={userInput} />
) : (
  <p className="center">
    Please enter a valid duration of at least 1 whole year.
  </p>
)}
    </>
  );
}

export default App;