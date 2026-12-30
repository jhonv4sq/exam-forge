import type { ComponentProps } from 'react'

type CardProps = ComponentProps<'div'>

const Card = ({ className = '', ...props }: CardProps) => {
    return (
        <div
            className={`py-10 rounded-xl bg-gray-800/50 shadow-lg backdrop-blur-md ${className}`}
            {...props}
        />
    )
}

const CardHeader = ({ className = '', ...props }: CardProps) => {
    return <div className={`px-16 pb-5 max-sm:px-8 flex justify-center ${className}`} {...props} />
}

const CardBody = ({ className = '', ...props }: CardProps) => {
    return <div className={`px-16 max-sm:px-8 ${className}`} {...props} />
}

Card.Header = CardHeader
Card.Body = CardBody

export default Card
