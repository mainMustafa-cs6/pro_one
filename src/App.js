
import BloodFooter from "./component/BloodFooter";
import BloodHeader from "./component/BloodHeader";
import MainBlood from "./component/MainBlood";
import  './App.css'

function App() {
  return (
    <div className="App">
      <header className="App-header">
      <BloodHeader/>
      <MainBlood/>
      <BloodFooter/>
      </header>
    </div>
  );
}

export default App;
