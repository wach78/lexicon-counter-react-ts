import { useState} from 'react'
import Counter from "./components/Counter";
import Collector from './components/Collector';
import Button from "./components/Button";
import { MAX_COUNTER_VALUE, COLLECTION_TARGET } from './Constants';
import './App.css'

function App() {

interface CounterState {
  id: number,
  value: number;
  disabled: boolean;
}

const [collected,  setCollected] = useState(0);

const increaseCounter = (id: number): void => {
  const updatedCounters = counters.map((counter) => {
    if (counter.id !== id) {
      return counter;
    }

    const newValue = counter.value + 1;

    return {
      ...counter,
      value: newValue,
      disabled: newValue >= MAX_COUNTER_VALUE,
    };
  });

  const newTotal = updatedCounters.reduce(
    (sum, counter) => sum + counter.value,
    0
  );

  if (newTotal === COLLECTION_TARGET) {
    setCollected((current) => current + newTotal);

    setCounters(
    updatedCounters.map((counter) => ({
      ...counter,
      value: 0,
      disabled: false,
    }))
  );

    return;
  }

  setCounters(updatedCounters);
};

const [counters, setCounters] = useState<CounterState[]>([
  { id: 1, value: 0, disabled: false },
  { id: 2, value: 0, disabled: false },
  { id: 3, value: 0, disabled: false },
  { id: 4, value: 0, disabled: false }
]);

  const total = counters.reduce(
    (sum, counter) => sum + counter.value,
    0
  );


const resetAll = (): void => {
  setCollected(0);

  setCounters((currentCounters) =>
    currentCounters.map((counter) => ({
      ...counter,
      value: 0,
      disabled: false,
    }))
  );
};

const addCounter = (): void => {
  setCounters((currentCounters) => {
    const newId =
      currentCounters.length > 0
        ? Math.max(...currentCounters.map((counter) => counter.id)) + 1
        : 1;

    return [
      ...currentCounters,
      {
        id: newId,
        value: 0,
        disabled: false
      }
    ];
  });
};

const removeCounter = (id: number): void => {
  setCounters((currentCounters) =>
    currentCounters.filter((counter) => counter.id !== id)
  );
}

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-white">

      <div className="mx-auto max-w-4xl">

        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-emerald-400">
            Samarbetsräknaren
          </h1>

          <p className="mt-2 text-slate-400">
            Hjälp räknarna att nå målet {COLLECTION_TARGET} tillsammans!
          </p>
        </header>

        <section className="mb-6 rounded-xl bg-slate-900 p-5">
          <div className="mb-3 flex justify-between text-sm text-slate-300">
            <span>Målprogress (Aktuell summa)</span>
            <span>{total} / {COLLECTION_TARGET}</span>
          </div>

          <progress
            className="w-full"
            value={total}
            max={COLLECTION_TARGET}
          />
        </section>

        <section className="mb-8 rounded-xl border border-emerald-500 p-8 text-center">

          <Collector value={collected} />
        
        </section>


        <section className="flex justify-center gap-4 p-4 mb-2">
          <Button
            text="Lägg till räknare"
            onClick={addCounter}
          />

          <Button
            text="Nollställ allt"
            onClick={resetAll}
            variant='secondary'
          />
        
        </section>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {counters.map((counter) => (
          <div
            key={counter.id}
            className="rounded-xl bg-slate-800 p-5"
          >
            <h3 className="mb-4 text-sm font-semibold text-slate-400">
              RÄKNARE #{counter.id}
            </h3>

            <Button
            text="Ta bort"
            onClick={() => removeCounter(counter.id)}
            variant='danger'
          />

            <Counter
              value={counter.value}
              disabled={counter.disabled}
              onIncrease={() => increaseCounter(counter.id)}
            />
          </div>
        ))}
      </section>

      </div>
  </main>
  );
}

export default App
