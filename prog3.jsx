import React, { useState } from 'react';

function Program3() {
  // State management
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  // Core logic functions
  const handleIncrease = () => {
    setCount(count + step);
  };

  const handleDecrease = () => {
    // Prevents the counter from going below 0
    if (count - step >= 0) {
      setCount(count - step);
    } else {
      setCount(0);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  const handleStepChange = (e) => {
    setStep(Number(e.target.value));
  };

  return (
    /* Outer container to replicate your notebook page borders */
    <div style={styles.pageContainer}>
      <div style={styles.outputLabel}>Output:-</div>
      
      /* The exact layout container from your drawing */
      <div style={styles.counterBox}>
        <h1 style={styles.title}>Simple Counter</h1>
        <h2 style={styles.countText}>Count: {count}</h2>
        
        <div style={styles.stepContainer}>
          <label style={styles.stepLabel}>Step: </label>
          <input 
            type="number" 
            value={step} 
            onChange={handleStepChange} 
            style={styles.stepInput}
          />
        </div>

        <div style={styles.buttonGroup}>
          <button onClick={handleIncrease} style={styles.button}>Increase</button>
          <button onClick={handleDecrease} style={styles.button}>Decrease</button>
          <button onClick={handleReset} style={styles.button}>Reset</button>
        </div>
      </div>
    </div>
  );
}

// Inline styles mimicking the precise box model and borders of your sketch
const styles = {
  pageContainer: {
    fontFamily: '"Times New Roman", Times, serif', // Matches the clean serif text style shown
    padding: '40px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#fff'
  },
  outputLabel: {
    alignSelf: 'flex-start',
    marginLeft: '15%',
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '10px',
    textDecoration: 'underline'
  },
  counterBox: {
    border: '1px solid #000000',
    padding: '40px 60px',
    textAlign: 'center',
    backgroundColor: '#ffffff',
    width: '380px',
    boxShadow: 'none'
  },
  title: {
    fontSize: '36px',
    fontWeight: 'normal',
    margin: '0 0 20px 0',
    color: '#000'
  },
  countText: {
    fontSize: '24px',
    fontWeight: 'bold',
    margin: '0 0 25px 0',
    color: '#000'
  },
  stepContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '15px',
    fontSize: '18px'
  },
  stepLabel: {
    marginRight: '5px'
  },
  stepInput: {
    border: '1px solid #000',
    fontSize: '16px',
    padding: '3px 5px',
    width: '180px',
    outline: 'none'
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0px' // Buttons are flush against each other in the drawing
  },
  button: {
    border: '1px solid #000',
    backgroundColor: '#fff',
    padding: '4px 12px',
    fontSize: '16px',
    cursor: 'pointer',
    fontFamily: 'inherit',
    marginLeft: '-1px' // Merges overlapping borders together cleanly
  }
};

export default Program3;