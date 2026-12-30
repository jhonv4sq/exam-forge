import { useId, type ComponentProps } from 'react'

type SelectProps = Omit<ComponentProps<'select'>, 'children' | 'multiple'> & {
    label?: string
    /** Option value -> visible text, already translated */
    values: Record<string, string>
    /** Text of the empty first option; omit it to leave that option out */
    placeholder?: string
    /** Error message, already translated */
    error?: string
}

const Select = ({ label, values, placeholder, error, id, className = '', ...props }: SelectProps) => {
    const generatedId = useId()
    const selectId = id ?? generatedId
    const errorId = `${selectId}-error`

    return (
        <div className="flex min-w-0 flex-col gap-1 text-left">
            {label && (
                <label htmlFor={selectId} className="ml-2 text-xs tracking-wider text-white">
                    {label}
                </label>
            )}
            <select
                id={selectId}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={`min-h-11 w-full rounded-[7px] border bg-slate-400/50 px-4 py-2 text-center text-base text-slate-200 shadow-lg outline-none backdrop-blur-md disabled:opacity-60 ${error ? 'border-red-600' : 'border-transparent focus:border-blue-400'} ${className}`}
                {...props}
            >
                {placeholder !== undefined && (
                    <option value="" className="bg-[#111517] text-slate-200">
                        {placeholder}
                    </option>
                )}
                {Object.entries(values).map(([value, text]) => (
                    <option key={value} value={value} className="bg-[#111517] text-slate-200">
                        {text}
                    </option>
                ))}
            </select>
            {error && (
                <span id={errorId} className="ml-2 text-xs text-red-300">
                    {error}
                </span>
            )}
        </div>
    )
}

export default Select
