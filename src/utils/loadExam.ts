export type Question = {
    question: string
    options: {
        type: string
        subtype?: string
        /** Original answer area, without the solution */
        image?: string
        /** Original answer area with the solution: show it only after answering */
        answer_image?: string
        /** Options by key; in some hotspots, options by group */
        answers: Record<string, string | boolean | Record<string, string>>
    }
    /** One key, several keys, or a key (or true/false) for each group */
    answer: string | string[] | Record<string, string | boolean>
    alert?: string
    explanation?: string
    incorrects_explanation?: string
    referencies?: string
}

/** Questions by number, in the order they appear in the exam */
export type Exam = Record<string, Question>

export type LoadedExam = {
    exam: Exam
    /** Language of the questions, which may not be the requested one */
    language: string
}

const files = import.meta.glob<Exam>('./exams/*/json/*.json', { import: 'default' })

const images = import.meta.glob<string>('./exams/*/image/*', {
    query: '?url',
    import: 'default',
    eager: true,
})

/** Loads an exam in the given language, or in the first one available. Null if it does not exist */
export const loadExam = async (name: string, language: string): Promise<LoadedExam | null> => {
    const folder = `./exams/${name}/json/`
    const paths = Object.keys(files).filter((path) => path.startsWith(folder))
    const path = paths.find((path) => path.endsWith(`-${language}.json`)) ?? paths[0]

    if (!path) return null

    return {
        exam: await files[path](),
        language: /-([a-z]{2})\.json$/.exec(path)?.[1] ?? language,
    }
}

/** Address of an exam image. Only the file name of the path in the JSON is used */
export const getImageUrl = (name: string, path: string): string | undefined => {
    return images[`./exams/${name}/image/${path.split('/').pop()}`]
}
