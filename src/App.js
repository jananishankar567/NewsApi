//import logo from './logo.svg';
import './App.css';
//import Timer from './components/Timer';
import { useState } from 'react';
import News from './components/News';

function App() {
  //Create a state to store selected category
  const [category,setCategory] = useState("general")
  return (
    <div className='App' style={{fontFamily:"times new roman"}}>
      <h1 style={{marginTop:'20px'}}>News Application</h1>
      <div 
      style={{
        dispaly:'flex',
        gap:'12px',
        justifyContent:'center',
      }}>
      <button onClick = { () => setCategory("general") }>General</button>
      <button onClick = { () => setCategory("technology") } >Technology</button>
      <button onClick = { () => setCategory("sports") }>Sports</button>
      <button onClick={() => setCategory("health")}>Health</button>
      <button onClick={() => setCategory("entertainment")}>Entertainment</button>
      <News category = {category} />
      </div>
    </div>
  );
}

export default App;

