import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getControl, getEmptyResponse, getSolution, grade, isComplete, type Response } from '../utils/grade'
import type { Question } from '../utils/loadExam'
import type { AnswerResult } from '../utils/progress'
import useSpeechSynthesis from '../utils/useSpeechSynthesis'
import AnswerArea from './answers/AnswerArea'
import Button from './Button'
import ExamImage from './ExamImage'
import Explanation from './Explanation'
import QuestionText from './QuestionText'
import SpeechButton from './SpeechButton'

type AnswerFormProps = {
    exam: string
    number: string
    question: Question
    /** Language of the question */
    language: string
    /** In a round the first answer is final and, once given, this button goes to the next question */
    nextText?: string
    onNext?: (result: AnswerResult) => void
    /** Hides the solution and the result: the user answers and goes to the next question */
    isExam?: boolean
}

const PANEL = 'rounded-xl bg-gray-900/85 p-4 text-left shadow-lg sm:p-6'

/** Name of each gap of the question and the text that the user has put in it */
const getGaps = (question: Question, response: Response): Record<string, string> => {
    const { answers } = question.options
    const control = getControl(question)

    if (control !== 'groups' && control !== 'draggable') return {}

    return Object.fromEntries(
        Object.keys(question.answer).map((name, index) => {
            const options = control === 'groups' ? answers[name] : answers

            return [name, (options as Record<string, string>)[response[index]] ?? name]
        }),
    )
}

/** A question with its controls, its result and its solution */
const AnswerForm = ({
    exam,
    number,
    question,
    language,
    nextText,
    onNext,
    isExam = false,
}: AnswerFormProps) => {
    const { t, i18n } = useTranslation('global')
    // The language of the app changes before the question in that language is loaded
    const speech = useSpeechSynthesis(`${i18n.resolvedLanguage}/${language}/${number}`)
    const [response, setResponse] = useState(() => getEmptyResponse(question))
    const [isAnswered, setIsAnswered] = useState(false)
    const [isSolutionShown, setIsSolutionShown] = useState(false)
    // Hiding the solution again does not change that it was seen
    const [isAssisted, setIsAssisted] = useState(false)
    // The solution can be seen without answering. The user's answer is kept for when it is hidden
    const isRevealed = isSolutionShown && !isAnswered
    const shownResponse = isRevealed ? getSolution(question) : response
    const { correct, total } = grade(question, response)
    const isCorrect = correct === total

    const check = () => {
        setIsAnswered(true)
        setIsSolutionShown(true)
    }

    const hideSolution = () => {
        setIsSolutionShown(false)
        if (speech.activeTarget === 'explanation') speech.stop()
    }

    const retry = () => {
        setResponse(getEmptyResponse(question))
        setIsAnswered(false)
        hideSolution()
        setIsAssisted(false)
    }

    const toggleSolution = () => {
        if (!isAnswered) setIsAssisted(true)

        if (isSolutionShown) {
            // Outside a round, hiding the solution lets the user change the answer
            if (!onNext) setIsAnswered(false)
            hideSolution()
        } else {
            setIsSolutionShown(true)
        }
    }

    const goToNext = () => {
        onNext?.({ isCorrect, correctPoints: correct, totalPoints: total, assisted: isAssisted })
    }

    const canContinue = isAnswered || isExam
    const mainButton = !canContinue
        ? { text: t('question.check'), onClick: check }
        : onNext
          ? { text: nextText, onClick: goToNext }
          : { text: t('question.retry'), onClick: retry }

    return (
        <div className="mx-auto grid w-full max-w-4xl phone-landscape:max-w-none gap-4">
            <article className={PANEL}>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <h1 className="text-lg font-bold text-blue-300">{t('question.title', { number })}</h1>
                    <SpeechButton
                        speech={speech}
                        target="question"
                        text={question.question}
                        language={language}
                    />
                </div>
                <QuestionText
                    exam={exam}
                    number={number}
                    text={question.question}
                    gaps={getGaps(question, shownResponse)}
                />
            </article>
            <div className={`${PANEL} grid gap-5`}>
                <h2 className="font-bold text-blue-300">
                    {t(isRevealed ? 'question.result-correct' : 'question.answer')}
                </h2>
                <fieldset disabled={isAnswered} className="min-w-0">
                    <AnswerArea
                        question={question}
                        response={shownResponse}
                        onChange={(newResponse) => !isAnswered && setResponse(newResponse)}
                        isChecked={isSolutionShown}
                    />
                </fieldset>
                {question.options.image && (
                    <details>
                        <summary className="cursor-pointer py-2 text-sm text-slate-300">
                            {t('question.original-image')}
                        </summary>
                        <ExamImage
                            exam={exam}
                            path={question.options.image}
                            alt={t('question.image', { number })}
                        />
                    </details>
                )}
                <div className="grid gap-3 sm:grid-flow-col sm:auto-cols-fr">
                    {!isRevealed && (
                        <Button
                            text={mainButton.text}
                            className="min-h-11 bg-blue-600 text-white hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-400"
                            disabled={!isComplete(response)}
                            // Only the first click of a double click: the button changes in place
                            onClick={(event) => event.detail < 2 && mainButton.onClick()}
                        />
                    )}
                    {!isExam && (
                        <Button
                            text={t(isSolutionShown ? 'question.hide-answer' : 'question.show-answer')}
                            className="min-h-11 border-white/30! text-white hover:bg-white/10"
                            onClick={toggleSolution}
                        />
                    )}
                </div>
            </div>
            <div role="status">
                {isAnswered && (
                    <p
                        className={`${PANEL} border text-lg font-bold ${isCorrect ? 'border-emerald-400 text-emerald-300' : 'border-red-400 text-red-300'}`}
                    >
                        {isCorrect ? `✓ ${t('question.result-correct')}` : `✗ ${t('question.result-incorrect')}`}
                        {total > 1 && ` ${t('question.score', { correct, total })}`}
                    </p>
                )}
            </div>
            {isSolutionShown && (
                <div className={PANEL}>
                    <Explanation
                        exam={exam}
                        number={number}
                        question={question}
                        language={language}
                        speech={speech}
                    />
                </div>
            )}
        </div>
    )
}

export default AnswerForm
