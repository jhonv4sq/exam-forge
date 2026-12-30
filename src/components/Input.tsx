import { useId, type ComponentProps } from 'react'

type InputProps = ComponentProps<'input'> & {
    label?: string
    /** Error message, already translated */
    error?: string
}

const Input = ({ label, error, id, className = '', ...props }: InputProps) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const errorId = `${inputId}-error`

    return (
        <div className="flex min-w-0 flex-col gap-1 text-left">
            {label && (
                <label htmlFor={inputId} className="ml-2 text-xs tracking-wider text-white">
                    {label}
                </label>
            )}
            <input
                id={inputId}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={`min-h-11 w-full rounded-lg border bg-slate-900/50 px-4 py-2 text-left text-base text-slate-100 shadow-lg outline-none transition-colors duration-200 placeholder:text-slate-400 disabled:opacity-60 ${error ? 'border-red-500' : 'border-white/15 hover:border-white/30 focus:border-blue-400'} ${className}`}
                {...props}
            />
            {error && (
                <span id={errorId} className="ml-2 text-xs text-red-300">
                    {error}
                </span>
            )}
        </div>
    )
}

export default Input
