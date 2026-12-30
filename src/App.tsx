import './css/App.css'
import { useTranslation } from 'react-i18next'
import { BrowserRouter as Router, Link, Route, Routes } from 'react-router-dom'
import Button from './components/Button'
import Evaluation from './views/Evaluation'
import Home from './views/Home'

function App() {
    const { t, i18n } = useTranslation('global')
    const language = i18n.resolvedLanguage

    return (
        <Router basename={import.meta.env.BASE_URL}>
            <header className="header sticky top-0 z-10 bg-[#111517] border-b border-blue-400">
                <nav className="w-full mx-auto sm:max-w-[540px] md:max-w-[600px] lg:max-w-[1066px] flex justify-between">
                    <div className="flex items-center">
                        <Link to="/" className="py-2 font-medium text-white text-base sm:text-lg">
                            {t('navbar.home')}
                        </Link>
                    </div>
                    <ul className="text-sm flex">
                        <li>
                            <Button
                                text="ES"
                                className="min-h-11 bg-transparent text-gray-400"
                                disabled={language === 'es'}
                                onClick={() => i18n.changeLanguage('es')}
                            />
                        </li>
                        <li>
                            <Button
                                text="EN"
                                className="min-h-11 bg-transparent text-gray-400"
                                disabled={language === 'en'}
                                onClick={() => i18n.changeLanguage('en')}
                            />
                        </li>
                    </ul>
                </nav>
            </header>
            <section>
                <div className="wrappers">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/evaluation/:exam" element={<Evaluation />} />
                    </Routes>
                </div>
            </section>
        </Router>
    )
}

export default App
