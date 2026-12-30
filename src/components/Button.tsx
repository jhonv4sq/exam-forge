import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<'button'> & {
    text?: string
}

const Button = ({ text = '', children, className = '', type = 'button', ...props }: ButtonProps) => {
    return (
        <button
            type={type}
            className={`rounded-lg border border-transparent px-[1.2em] py-[0.6em] font-medium cursor-pointer transition ease-in duration-200 hover:border-[#646cff] focus-visible:outline-2 focus-visible:outline-blue-400 disabled:text-white disabled:border-transparent disabled:cursor-default ${className}`}
            {...props}
        >
            {children ?? text}
        </button>
    )
}

export default Button
