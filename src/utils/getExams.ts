// Only the paths are needed here, so the content of the exams is not loaded
const paths = Object.keys(import.meta.glob('./exams/*/json/*.json'))

/** Names of the available exams: one per subfolder of utils/exams */
const getExams = (): string[] => {
    const names = paths.map((path) => path.split('/')[2])

    return [...new Set(names)].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
}

export default getExams
