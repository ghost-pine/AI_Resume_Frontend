import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Profile from './Pages/Profile'
import './App.css'
import Start from './Pages/Start'
import Generate from './Pages/Generate'
import SignIn from './Pages/SignIn'
import SignUp from './Pages/SignUp'
import Preview from './Pages/Preview'

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" Component={Start}/>
          <Route path="/sign" Component={SignIn}/>
          <Route path="/signup" Component={SignUp}/>
          <Route path="/profile" Component={Profile}/>
          <Route path="/generate" Component={Generate}/>
          <Route path="/preview" Component={Preview}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
