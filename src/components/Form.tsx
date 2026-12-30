import type { ComponentProps } from 'react'

type FormProps = Omit<ComponentProps<'form'>, 'onSubmit'> & {
    handleSubmit?: ComponentProps<'form'>['onSubmit']
}

const Form = ({ handleSubmit, className = '', ...props }: FormProps) => {
    return (
        <form
            onSubmit={handleSubmit ?? ((event) => event.preventDefault())}
            className={`grid gap-3 ${className}`}
            {...props}
        />
    )
}

export default Form
