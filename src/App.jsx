import React from 'react' 
import { BrowserRouter as Router, Route, Routes, BrowserRouter} from 'react-router-dom'
import WorkerLogin from './components/WorkerLogin'
import ConsumerLogin from './components/ConsumerLogin'
import WorkerLayout from './components/workerLayout'
import WorkerHome from './components/workerHome'
import CustomerCheck from './components/CustomerCheck'

function App() {

  return (
    
    <Router>
      <Routes>
        <Route path="/" element={<WorkerLogin />} />
        <Route path="/ConsumerLogin" element={<ConsumerLogin />} />
        <Route path="/workerLayout" element={<WorkerLayout />} >
          <Route index element={<WorkerHome />} />
          <Route path="customerCheck" element={<CustomerCheck />} />
        </Route>
      </Routes>
    </Router>
    
  )
}

export default App