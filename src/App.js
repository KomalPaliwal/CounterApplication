import './App.css';
import Employee from './component/ButtonClass';
import ButtonFunction from './component/ButtonFunction';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Assignment-2 Counter Application</h1>
      </header>
      <div className='container'>
        <div className='classComponent'>
          <Employee></Employee>
        </div>
        <div className='functionComponent'>
          <ButtonFunction></ButtonFunction>
        </div>
      </div>
    </div>
    
  );
}

export default App;
