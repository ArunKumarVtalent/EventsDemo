import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';

function App() {

  var btnclick = () => {
    alert('Button Clicked');
  }

  function btnclick3() {
    alert('Button 3 Clicked');
  }

  var btnDblClick = () => {
    alert('Button 4 Double Clicked');
  }

  var keyPress = (event) => {
    alert('Key Pressed: ' + event.key);
  }

  return (
    <div>
      <div>
        <input type='button' value='Click Me' className='btn btn-primary' onClick={btnclick}/>
      </div>
      <hr/>
      <div>
        <input type='button' value='Click Me 2' className='btn btn-danger' onClick={() => {alert('Button 2 Clicked');}}/>
      </div>
       <hr/>
      <div>
        <input type='button' value='Click Me 3' className='btn btn-success' onClick={btnclick3}/>
      </div>
       <hr/>
      <div>
        <input type='button' value='Click Me 4' className='btn btn-warning' onDoubleClick={btnDblClick}/>
      </div>
      <hr/>
      <div>
        <input type='button' value='Click Me 5' className='btn btn-info' onMouseOver={() => {alert('Mouse Over');}} onMouseOut={() => {alert('Mouse Out');}}/>
      </div>
      <hr/>
      <div>
        <input type='text' className='form-control' onKeyPress={keyPress}/>
      </div>
      <hr/>
      <div>
        <select className='form-select' onChange={(event) => {alert('Selected: ' + event.target.value);}}>
          <option value='Option 1'>Option 1</option>
          <option value='Option 2'>Option 2</option>
          <option value='Option 3'>Option 3</option>
        </select>
      </div>
    </div>
  );
}

export default App;
