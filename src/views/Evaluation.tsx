import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Layout from '../components/Layout'
import Navbar from '../components/Navbar'
import PendingRound from '../components/PendingRound'
import QuestionCard from '../components/QuestionCard'
import RoundDialog from '../components/RoundDialog'
import Select from '../components/Select'
import Sidebar from '../components/Sidebar'
import StartRoundDialogs from '../components/StartRoundDialogs'
import StorageNotice from '../components/StorageNotice'
import StudyProgress from '../components/StudyProgress'
import SweetAlert from '../components/SweetAlert'
import { createExamRound, EXAM_QUESTIONS } from '../utils/round'
import useExam from '../utils/useExam'
import useProgress from '../utils/useProgress'
import useStartRound from '../utils/useStartRound'

const MENU_ID = 'evaluation-menu'

// Tailwind's lg: from this width the menu sits next to the list instead of covering it
const WIDE_SCREEN = '(min-width: 64rem)'

const Evaluation = () => {
    const { t } = useTranslation('global')
    const { exam: name = '' } = useParams()
    const { hash } = useLocation()
    const { exam, isLoading } = useExam(name)
    const stored = useProgress(name)
    const { activeRound } = stored.progress
    const { start, resume, abandon, conflict, saveError } = useStartRound(name)
    const [menuOpen, setMenuOpen] = useState(() => window.matchMedia(WIDE_SCREEN).matches)
    const [isRoundDialogOpen, setIsRoundDialogOpen] = useState(false)
    const [isExamDialogOpen, setIsExamDialogOpen] = useState(false)
    // Without an exam there is nothing to filter
    const isMenuVisible = menuOpen && (isLoading || Boolean(exam))
    const hasScrolled = useRef(false)

    // The filters are copied to the address, so they are kept when coming back from a question
    const [searchParams, setSearchParams] = useSearchParams()
    const [filters, setFilters] = useState({
        type: searchParams.get('type') ?? '',
        number: searchParams.get('number') ?? '',
    })
    const { type, number } = filters

    // Coming back from a question, the list starts at that question
    useEffect(() => {
        if (!exam || hasScrolled.current) return
        hasScrolled.current = true
        if (!hash) return

        // Twice: the questions nearby only take their real size once they are on screen
        const scroll = () => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
        scroll()
        requestAnimationFrame(() => requestAnimationFrame(scroll))
    }, [exam, hash])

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

    const changeFilters = (changes: Partial<typeof filters>) => {
        const newFilters = { ...filters, ...changes }
        setFilters(newFilters)
        setSearchParams(Object.entries(newFilters).filter(([, value]) => value), { replace: true })
        window.scrollTo(0, 0)
    }

    const changeNumber = (value: string) => {
        // Digits only, without leading zeros, as in the numbers of the questions
        changeFilters({ number: value.replace(/\D/g, '').replace(/^0+/, '') })
    }

    const numbers = questions.map(([number]) => number)

    const navbar = (
        <>
            <Navbar
                menu={
                    <Button
                        className="min-h-11 px-2.5! py-0! text-white disabled:opacity-60 sm:max-lg:-ml-3"
                        aria-label={t('evaluation.menu')}
                        aria-expanded={isMenuVisible}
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
                <Button
                    text={t('navbar.study')}
                    className="min-h-11 px-1.5! py-0! text-base text-white disabled:opacity-60 sm:ml-2 sm:px-2! sm:text-lg"
                    disabled={!exam}
                    onClick={() => setIsRoundDialogOpen(true)}
                />
                <Button
                    className="min-h-11 px-1.5! py-0! text-base whitespace-nowrap text-white disabled:opacity-60 sm:px-2! sm:text-lg"
                    aria-label={t('navbar.exam')}
                    disabled={!exam}
                    onClick={() => setIsExamDialogOpen(true)}
                >
                    <span className="sm:hidden">{t('navbar.exam-short')}</span>
                    <span className="max-sm:hidden">{t('navbar.exam')}</span>
                </Button>
            </Navbar>
            <Sidebar
                id={MENU_ID}
                label={t('evaluation.menu')}
                open={isMenuVisible}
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
                        onChange={(event) => changeFilters({ type: event.target.value })}
                    />
                </div>
            </Sidebar>
            {isRoundDialogOpen && (
                <RoundDialog
                    numbers={numbers}
                    onStart={start}
                    onClose={() => setIsRoundDialogOpen(false)}
                />
            )}
            {isExamDialogOpen && (
                <SweetAlert
                    title={t('exam.ready-title')}
                    icon="question"
                    confirmText={t('exam.start')}
                    cancelText={t('exam.cancel')}
                    onConfirm={() => start(createExamRound(numbers))}
                    onClose={() => setIsExamDialogOpen(false)}
                >
                    <p className="text-center">
                        {t('exam.ready-text', { count: Math.min(EXAM_QUESTIONS, numbers.length) })}
                    </p>
                </SweetAlert>
            )}
            <StartRoundDialogs conflict={conflict} saveError={saveError} />
        </>
    )

    // Also while loading, so the list does not move when it appears
    const menuSpace = `transition-[padding] duration-200 ${isMenuVisible ? 'lg:pl-72' : ''}`

    if (isLoading) {
        return (
            <Layout navbar={navbar} className={menuSpace}>
                <p role="status">{t('evaluation.loading')}</p>
            </Layout>
        )
    }

    if (!exam) {
        return (
            <Layout navbar={navbar}>
                <Card className="mx-auto max-w-xl phone-landscape:max-w-none">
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
        <Layout navbar={navbar} className={`items-start ${menuSpace}`}>
            <div className="mx-auto grid max-w-4xl phone-landscape:max-w-none gap-4">
                <header className="rounded-xl bg-gray-900/85 p-4 shadow-lg sm:p-6">
                    <h1 className="text-xl font-bold wrap-anywhere">{name}</h1>
                    <p role="status">
                        {isFiltered
                            ? t('evaluation.filtered', { visible: visible.length, count: questions.length })
                            : t('evaluation.count', { count: questions.length })}
                    </p>
                </header>
                <StorageNotice exam={name} stored={stored} />
                {activeRound && (
                    <PendingRound
                        round={activeRound}
                        onResume={() => resume(activeRound)}
                        onAbandon={() => abandon(activeRound.id)}
                    />
                )}
                <StudyProgress numbers={numbers} progress={stored.progress} onStart={start} />
                {visible.length === 0 && (
                    <p className="rounded-xl bg-gray-900/85 p-4 shadow-lg sm:p-6">
                        {t('evaluation.no-results')}
                    </p>
                )}
                <ol className="grid gap-4">
                    {visible.map(([number, { question }]) => (
                        <li key={number} id={`question-${number}`} className="min-w-0 scroll-mt-20">
                            <QuestionCard exam={name} number={number} text={question} />
                        </li>
                    ))}
                </ol>
            </div>
        </Layout>
    )
}

export default Evaluation
