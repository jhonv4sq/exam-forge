import './css/App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Evaluation from './views/Evaluation'
import Home from './views/Home'

function App() {
    return (
        <Router basename={import.meta.env.BASE_URL}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/evaluation/:exam" element={<Evaluation />} />
            </Routes>
        </Router>
    )
}

export default App
