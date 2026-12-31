import './css/App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Evaluation from './views/Evaluation'
import Exam from './views/Exam'
import Home from './views/Home'
import Question from './views/Question'
import Score from './views/Score'
import Study from './views/Study'

function App() {
    return (
        <Router basename={import.meta.env.BASE_URL}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/evaluation/:exam" element={<Evaluation />} />
                <Route path="/evaluation/:exam/:number" element={<Question />} />
                <Route path="/study/:exam" element={<Study />} />
                <Route path="/exam/:exam" element={<Exam />} />
                <Route path="/score/:exam" element={<Score />} />
            </Routes>
        </Router>
    )
}

export default App
