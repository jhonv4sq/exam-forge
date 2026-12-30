export type Question = {
    question: string
    options: {
        type: string
    }
}

/** Questions by number, in the order they appear in the exam */
export type Exam = Record<string, Question>

const files = import.meta.glob<Exam>('./exams/*/json/*.json', { import: 'default' })

const images = import.meta.glob<string>('./exams/*/image/*', {
    query: '?url',
    import: 'default',
    eager: true,
})

/** Loads an exam in the given language, or in the first one available. Null if it does not exist */
export const loadExam = async (name: string, language: string): Promise<Exam | null> => {
    const folder = `./exams/${name}/json/`
    const paths = Object.keys(files).filter((path) => path.startsWith(folder))
    const path = paths.find((path) => path.endsWith(`-${language}.json`)) ?? paths[0]

    return path ? files[path]() : null
}

/** Address of an exam image. Only the file name of the path in the JSON is used */
export const getImageUrl = (name: string, path: string): string | undefined => {
    return images[`./exams/${name}/image/${path.split('/').pop()}`]
}
