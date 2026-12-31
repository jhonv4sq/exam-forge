import type { ComponentProps } from 'react'

type ToggleProps = Omit<ComponentProps<'input'>, 'type' | 'role'> & {
    /** Name for screen readers, already translated */
    label: string
}

/** On/off switch */
const Toggle = ({ label, className = '', ...props }: ToggleProps) => {
    return (
        <label
            title={label}
            className={`flex min-h-11 shrink-0 cursor-pointer items-center has-disabled:cursor-default has-disabled:opacity-60 ${className}`}
        >
            <input type="checkbox" role="switch" aria-label={label} className="peer sr-only" {...props} />
            <span
                aria-hidden="true"
                className="h-7 w-12 rounded-full bg-slate-600 p-1 transition-colors duration-200 after:block after:size-5 after:rounded-full after:bg-white after:transition-transform after:duration-200 peer-checked:bg-blue-600 peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-400"
            />
        </label>
    )
}

export default Toggle
