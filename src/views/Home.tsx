import { useTranslation } from 'react-i18next'
import Card from '../components/Card'
import Form from '../components/Form'
import Select from '../components/Select'
import getExams from '../utils/getExams'

const exams = Object.fromEntries(getExams().map((name) => [name, name]))
const hasExams = Object.keys(exams).length > 0

const Home = () => {
    const { t } = useTranslation('global')

    return (
        <Card className="mx-auto max-w-xl">
            <Card.Header>
                <h1 className="text-base font-bold uppercase">{t('home.header')}</h1>
            </Card.Header>
            <Card.Body>
                {hasExams ? (
                    <Form>
                        <Select
                            name="exam"
                            label={t('home.exam')}
                            values={exams}
                            placeholder={t('home.select')}
                            required
                        />
                    </Form>
                ) : (
                    <p>{t('home.empty')}</p>
                )}
            </Card.Body>
        </Card>
    )
}

export default Home
