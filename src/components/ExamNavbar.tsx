import { useTranslation } from 'react-i18next'
import { Link, type To } from 'react-router-dom'
import Navbar from './Navbar'

type ExamNavbarProps = {
    /** Address of the list of questions */
    evaluation: To
}

/** Navigation bar of the views inside an exam, with a link to its questions */
const ExamNavbar = ({ evaluation }: ExamNavbarProps) => {
    const { t } = useTranslation('global')

    return (
        <Navbar>
            <Link to={evaluation} className="ml-2 py-2 font-medium text-white text-base sm:ml-4 sm:text-lg">
                {t('navbar.evaluation')}
            </Link>
        </Navbar>
    )
}

export default ExamNavbar
