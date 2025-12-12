import React from 'react';
import Greeting from './components/Greeting';
import Counter from './components/Counter';
import './App.css';

function App() {
  return (
    <div className="App">
      <Greeting name="TypeScript User" />
      <Counter />
    </div>
  );
}

export default App;


