import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import ExamNavbar from '../components/ExamNavbar'
import Layout from '../components/Layout'
import { createRound, getPoints, type Round } from '../utils/round'

const Score = () => {
    const { t, i18n } = useTranslation('global')
    const { exam: name = '' } = useParams()
    const navigate = useNavigate()
    const round = useLocation().state as Round | null
    const encodedName = encodeURIComponent(name)
    const evaluation = `/evaluation/${encodedName}`

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    // Without a finished round there is no score
    if (!round) return <Navigate to={evaluation} replace />

    const { numbers, failed } = round
    const points = getPoints(round).toLocaleString(i18n.resolvedLanguage, { maximumFractionDigits: 2 })

    const repeatFailed = () => navigate(`/study/${encodedName}`, { state: createRound(failed) })

    return (
        <Layout navbar={<ExamNavbar evaluation={evaluation} />}>
            <Card className="mx-auto max-w-xl phone-landscape:max-w-none bg-gray-900/85!">
                <Card.Header>
                    <h1 className="text-xl font-bold">{t('score.title')}</h1>
                </Card.Header>
                <Card.Body className="grid gap-6">
                    <p>
                        <strong className="text-5xl text-blue-300">{points}</strong>{' '}
                        <span className="text-slate-300">{t('score.out-of')}</span>
                    </p>
                    <dl className="grid grid-cols-2 gap-3">
                        <div className="rounded-lg border border-emerald-400 bg-emerald-400/10 p-3">
                            <dt className="text-sm">{t('score.correct')}</dt>
                            <dd className="text-2xl font-bold text-emerald-300">
                                {numbers.length - failed.length}
                            </dd>
                        </div>
                        <div className="rounded-lg border border-red-400 bg-red-400/10 p-3">
                            <dt className="text-sm">{t('score.failed')}</dt>
                            <dd className="text-2xl font-bold text-red-300">{failed.length}</dd>
                        </div>
                    </dl>
                    {failed.length === 0 ? (
                        <p>{t('score.perfect')}</p>
                    ) : (
                        <>
                            <div>
                                <h2 className="mb-3 font-medium">{t('score.review')}</h2>
                                <ul className="flex flex-wrap justify-center gap-2">
                                    {failed.map((number) => (
                                        <li key={number}>
                                            <Link
                                                to={`${evaluation}/${encodeURIComponent(number)}`}
                                                aria-label={t('question.title', { number })}
                                                className="grid min-h-11 min-w-11 place-items-center rounded-lg border border-white/15 bg-slate-800 px-2 transition-colors duration-200 hover:border-blue-400"
                                            >
                                                {number}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Button
                                text={t('score.repeat')}
                                className="min-h-11 bg-blue-600 text-white hover:bg-blue-500"
                                onClick={repeatFailed}
                            />
                        </>
                    )}
                </Card.Body>
            </Card>
        </Layout>
    )
}

export default Score
