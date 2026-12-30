import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Layout from '../components/Layout'
import Navbar from '../components/Navbar'
import Question from '../components/Question'
import Select from '../components/Select'
import Sidebar from '../components/Sidebar'
import { loadExam, type Exam } from '../utils/loadExam'

type Loaded = {
    name: string
    exam: Exam | null
}

const MENU_ID = 'evaluation-menu'

const Evaluation = () => {
    const { t, i18n } = useTranslation('global')
    const { exam: name = '' } = useParams()
    const language = i18n.resolvedLanguage ?? 'en'
    const [loaded, setLoaded] = useState<Loaded>()
    const [menuOpen, setMenuOpen] = useState(false)
    const [type, setType] = useState('')
    const [number, setNumber] = useState('')

    useEffect(() => {
        let ignore = false

        loadExam(name, language)
            .catch(() => null)
            .then((exam) => {
                if (!ignore) setLoaded({ name, exam })
            })

        return () => {
            ignore = true
        }
    }, [name, language])

    // While another language loads, the current questions stay on screen
    const isLoading = loaded?.name !== name
    const exam = isLoading ? null : loaded.exam

    const questions = Object.entries(exam ?? {})
    const isFiltered = Boolean(type || number)
    const visible = questions.filter(
        ([key, { options }]) => (!type || options.type === type) && (!number || key === number),
    )
    const types = Object.fromEntries(
        questions.map(([, { options }]) => [
            options.type,
            t(`evaluation.types.${options.type}`, { defaultValue: options.type }),
        ]),
    )

    const changeType = (value: string) => {
        setType(value)
        window.scrollTo(0, 0)
    }

    const changeNumber = (value: string) => {
        // Digits only, without leading zeros, as in the numbers of the questions
        setNumber(value.replace(/\D/g, '').replace(/^0+/, ''))
        window.scrollTo(0, 0)
    }

    const navbar = (
        <>
            <Navbar
                menu={
                    <Button
                        className="min-h-11 px-2.5! py-0! text-white disabled:opacity-60"
                        aria-label={t('evaluation.menu')}
                        aria-expanded={menuOpen}
                        aria-controls={MENU_ID}
                        disabled={!exam}
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            className="size-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true"
                        >
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </Button>
                }
            >
                {/* Room for three more options of 44px each */}
                <div className="w-33 shrink" />
            </Navbar>
            <Sidebar
                id={MENU_ID}
                label={t('evaluation.menu')}
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
            >
                <div className="grid gap-4">
                    <Input
                        type="search"
                        inputMode="numeric"
                        autoComplete="off"
                        label={t('evaluation.number')}
                        placeholder={t('evaluation.number-example')}
                        value={number}
                        onChange={(event) => changeNumber(event.target.value)}
                    />
                    <Select
                        label={t('evaluation.type')}
                        values={types}
                        placeholder={t('evaluation.all-types')}
                        value={type}
                        onChange={(event) => changeType(event.target.value)}
                    />
                </div>
            </Sidebar>
        </>
    )

    if (isLoading) {
        return (
            <Layout navbar={navbar}>
                <p role="status">{t('evaluation.loading')}</p>
            </Layout>
        )
    }

    if (!exam) {
        return (
            <Layout navbar={navbar}>
                <Card className="mx-auto max-w-xl">
                    <Card.Body>
                        <p className="mb-4">{t('evaluation.not-found')}</p>
                        <Link to="/" className="font-medium text-blue-300 underline">
                            {t('evaluation.back')}
                        </Link>
                    </Card.Body>
                </Card>
            </Layout>
        )
    }

    return (
        <Layout
            navbar={navbar}
            className={`items-start transition-[padding] duration-200 ${menuOpen ? 'lg:pl-72' : ''}`}
        >
            <div className="mx-auto grid max-w-4xl gap-4">
                <header className="rounded-xl bg-gray-900/85 p-4 shadow-lg sm:p-6">
                    <h1 className="text-xl font-bold wrap-anywhere">{name}</h1>
                    <p role="status">
                        {isFiltered
                            ? t('evaluation.filtered', { visible: visible.length, count: questions.length })
                            : t('evaluation.count', { count: questions.length })}
                    </p>
                </header>
                {visible.length === 0 && (
                    <p className="rounded-xl bg-gray-900/85 p-4 shadow-lg sm:p-6">
                        {t('evaluation.no-results')}
                    </p>
                )}
                <ol className="grid gap-4">
                    {visible.map(([number, { question }]) => (
                        <li key={number} className="min-w-0">
                            <Question exam={name} number={number} text={question} />
                        </li>
                    ))}
                </ol>
            </div>
        </Layout>
    )
}

export default Evaluation
