import Card from './components/Card.jsx'
import Leftside from './components/Leftside.jsx'
import Navbar from './components/Navbar.jsx'
const App = () => {
  return (  // encapsulate all in single div cos only one thing can be returned 
            // else use fragments: these are empty tags
    <div>   
     
      
      <Navbar/>
      <Leftside/>
    </div>
    
  )
}

export default App
