// import logo from './logo.svg';
import './App.css';

import React, { useState } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';

import{
  BrowserRouter as Router,
  Routes,
  Route,
  
} from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

// export default class App extends Component {
const App=()=>{
   const pageSize=5;

  // state={
  //   progress:0
  // }
  const [progress,setProgress]=useState(0)
  // setProgress=(progress)=>{
  //   this.setState({progress:progress})
  // }
  // render() {
    return (
      <div>
<Router>

<Navbar/>
<LoadingBar
        color="#f11946"
        progress={progress}
        // onLoaderFinished={() => setProgress(0)}
      />

{/* <News setProgress={setProgress} pageSize={this.pageSize} country="us" category="sports"/> */}
<Routes>

  <Route exact path="/" element={<News setProgress={setProgress}  key="general" pageSize={pageSize} country="us" category="general"/>}/>
<Route exact path="/business" element={<News setProgress={setProgress}  key="business" pageSize={pageSize} country="us" category="business"/>}/>
<Route exact path="/entertainment" element={<News setProgress={setProgress}  key="entertainment" pageSize={pageSize} country="us" category="entertainment"/>}/>
<Route exact path="/general" element={<News setProgress={setProgress}  key="general" pageSize={pageSize} country="us" category="general"/>}/>
<Route exact path="/health" element={<News setProgress={setProgress}  key="health" pageSize={pageSize} country="us" category="health"/>}/>
<Route exact path="/science" element={<News setProgress={setProgress}  key="science" pageSize={pageSize} country="us" category="science"/>}/>
<Route exact path="/sports" element={<News setProgress={setProgress}  key="sports" pageSize={pageSize} country="us" category="sports"/>}/>
<Route exact path="/technology" element={<News setProgress={setProgress}  key="technology" pageSize={pageSize} country="us" category="technology"/>}/>
  
</Routes>
</Router>
      </div>
    )
  }
// }

export default App;















// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React with codes
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
