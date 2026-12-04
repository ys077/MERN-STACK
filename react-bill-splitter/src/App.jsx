import { useState } from 'react';
import BillInput from './components/BillInput';
import TipSelector from './components/TipSelector';
import PeopleInput from './components/PeopleInput';
import Summary from './components/Summary';
import './App.css';

const DEFAULT_BILL = '';
const DEFAULT_TIP = '10';
const DEFAULT_PEOPLE = '1';

function App() {
  const [bill, setBill] = useState(DEFAULT_BILL);
  const [tip, setTip] = useState(DEFAULT_TIP);
  const [people, setPeople] = useState(DEFAULT_PEOPLE);

  const parsedBill = bill === '' ? 0 : Number(bill);
  const parsedTip = tip === '' ? 0 : Number(tip);
  const parsedPeople = people === '' ? 0 : Number(people);

  const billError =
    Number.isNaN(parsedBill) || parsedBill < 0
      ? 'Bill amount cannot be negative.'
      : '';

  const tipError =
    Number.isNaN(parsedTip) || parsedTip < 0
      ? 'Tip percentage cannot be negative.'
      : '';

  const peopleError =
    Number.isNaN(parsedPeople) || parsedPeople < 1 || !Number.isInteger(parsedPeople)
      ? 'Number of people must be a whole number of at least 1.'
      : '';

  const hasErrors = Boolean(billError || tipError || peopleError);

  // Derived values calculated during rendering (not stored in state)
  const tipAmount = hasErrors ? 0 : (parsedBill * parsedTip) / 100;
  const total = hasErrors ? 0 : parsedBill + tipAmount;
  const perPerson = hasErrors ? 0 : total / parsedPeople;

  const isDefault =
    bill === DEFAULT_BILL &&
    tip === DEFAULT_TIP &&
    people === DEFAULT_PEOPLE;

  function handleReset() {
    setBill(DEFAULT_BILL);
    setTip(DEFAULT_TIP);
    setPeople(DEFAULT_PEOPLE);
  }

  return (
    <main className="splitter-page">
      <header className="splitter-header">
        <p className="splitter-eyebrow">INR Calculator</p>
        <h1 className="splitter-title">Bill Splitter</h1>
        <p className="splitter-subtitle">
          Split restaurant bills and tips fairly in Indian Rupees.
        </p>
      </header>

      <div className="splitter-card">
        <div className="inputs-panel">
          <BillInput value={bill} onChange={setBill} error={billError} />
          <TipSelector tip={tip} onSelectTip={setTip} error={tipError} />
          <PeopleInput
            value={people}
            onChange={setPeople}
            error={peopleError}
          />
        </div>

        <Summary
          tipAmount={tipAmount}
          total={total}
          perPerson={perPerson}
          hasErrors={hasErrors}
          isDefault={isDefault}
          onReset={handleReset}
        />
      </div>
    </main>
  );
}

export default App;
