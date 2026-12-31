import type { ComponentProps } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import Form from '../components/Form'
import Layout from '../components/Layout'
import Navbar from '../components/Navbar'
import Select from '../components/Select'
import getExams from '../utils/getExams'

const exams = Object.fromEntries(getExams().map((name) => [name, name]))
const hasExams = Object.keys(exams).length > 0

const Home = () => {
    const { t } = useTranslation('global')
    const navigate = useNavigate()

    const handleSubmit: ComponentProps<typeof Form>['handleSubmit'] = (event) => {
        event.preventDefault()
        const exam = String(new FormData(event.currentTarget).get('exam'))
        navigate(`/evaluation/${encodeURIComponent(exam)}`)
    }

    return (
        <Layout navbar={<Navbar />}>
            <Card className="mx-auto max-w-xl phone-landscape:max-w-none">
                <Card.Header>
                    <h1 className="text-base font-bold uppercase">{t('home.header')}</h1>
                </Card.Header>
                <Card.Body>
                    {hasExams ? (
                        <Form handleSubmit={handleSubmit}>
                            <Select
                                name="exam"
                                label={t('home.exam')}
                                values={exams}
                                placeholder={t('home.select')}
                                required
                            />
                            <Button
                                text={t('home.submit')}
                                type="submit"
                                className="min-h-11 bg-blue-600 text-white hover:bg-blue-500"
                            />
                        </Form>
                    ) : (
                        <p>{t('home.empty')}</p>
                    )}
                </Card.Body>
            </Card>
        </Layout>
    )
}

export default Home
