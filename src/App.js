import BillInput from './BillInput';

import SelectPercentage from './SelectPercentage';
import OutPut from './OutPut';
import Button from './Button';
import { useState } from 'react';

function App() {
  const [bill, setBill] = useState('');
  const [percentage1, setPercentage1] = useState(0);
  const [percentage2, setPercentage2] = useState(0);
  const tip = bill * ((percentage1 + percentage2) / 2 / 100);
  function handleReset() {
    setBill('');
    setPercentage1(0);
    setPercentage2(0);
  }
  return (
    <div className="App">
      <BillInput bill={bill} onSetBill={setBill}></BillInput>
      <SelectPercentage
        label="How did you like the service?"
        percentage={percentage1}
        onSelect={setPercentage1}
      ></SelectPercentage>
      <SelectPercentage
        label="How did your friend like the service?"
        percentage={percentage2}
        onSelect={setPercentage2}
      ></SelectPercentage>
      {bill > 0 && (
        <>
          <OutPut bill={bill} tip={tip}></OutPut>
          <Button onReset={handleReset}></Button>
        </>
      )}
    </div>
  );
}

export default App;
