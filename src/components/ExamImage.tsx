import { getImageUrl } from '../utils/loadExam'

type ExamImageProps = {
    exam: string
    /** Path as written in the JSON */
    path: string
    alt: string
}

/** Image of an exam. Selecting it opens it at full size */
const ExamImage = ({ exam, path, alt }: ExamImageProps) => {
    const url = getImageUrl(exam, path)

    if (!url) return <p>{path}</p>

    return (
        <a href={url} target="_blank" rel="noreferrer" className="relative z-1 block w-fit max-w-full">
            <img src={url} alt={alt} loading="lazy" className="max-w-full rounded-md" />
        </a>
    )
}

export default ExamImage
