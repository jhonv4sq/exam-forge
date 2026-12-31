import { useEffect, useEffectEvent, useState, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import Swal, { type SweetAlertIcon } from 'sweetalert2'

type SweetAlertProps = {
    title: string
    icon?: SweetAlertIcon
    confirmText: string
    /** Without it there is no cancel button */
    cancelText?: string
    /** Error message, already translated, if the dialog cannot be confirmed yet */
    validate?: () => string | undefined
    onConfirm?: () => void
    /** Always called when it closes, before onConfirm: stop rendering the dialog here */
    onClose: () => void
    children?: ReactNode
}

/** Escape closes an open list first, without reaching the dialog */
const keepEscapeInList = (event: KeyboardEvent) => {
    const isListOpen = CSS.supports('selector(:open)') && (event.target as Element).closest('select:open')

    if (event.key === 'Escape' && isListOpen) event.stopPropagation()
}

/** SweetAlert dialog with React content. It is open while it is rendered */
const SweetAlert = ({
    title,
    icon,
    confirmText,
    cancelText,
    validate,
    onConfirm,
    onClose,
    children,
}: SweetAlertProps) => {
    const [content] = useState(() => document.createElement('div'))

    const getOptions = useEffectEvent(() => ({
        title,
        icon,
        confirmButtonText: confirmText,
        cancelButtonText: cancelText,
        showCancelButton: Boolean(cancelText),
    }))
    const getError = useEffectEvent(() => validate?.())
    const finish = useEffectEvent((isConfirmed: boolean) => {
        onClose()
        if (isConfirmed) onConfirm?.()
    })

    useEffect(() => {
        let isOpen = true
        let isConfirmed = false

        Swal.fire({
            ...getOptions(),
            html: content,
            background: '#1a222d',
            color: '#e2e8f0',
            confirmButtonColor: '#2563eb',
            cancelButtonColor: '#475569',
            customClass: {
                // On a phone in landscape the buttons would not fit below the icon
                icon: '[@media(max-height:30rem)]:hidden!',
                validationMessage: 'bg-red-950! text-red-200!',
            },
            reverseButtons: true,
            preConfirm: () => {
                const error = getError()

                if (error) {
                    Swal.showValidationMessage(error)
                    return false
                }

                isConfirmed = true
            },
            // Once the closing animation ends, so the content does not disappear before
            didClose: () => {
                if (!isOpen) return
                isOpen = false
                finish(isConfirmed)
            },
        })

        return () => {
            if (!isOpen) return
            isOpen = false
            Swal.close()
        }
    }, [content])

    return createPortal(
        <form
            noValidate
            className="grid gap-5 text-left text-base"
            // The error message goes away when something changes
            onChange={() => Swal.resetValidationMessage()}
            onKeyDown={keepEscapeInList}
            onSubmit={(event) => {
                event.preventDefault()
                Swal.clickConfirm()
            }}
        >
            {children}
            {/* Lets the Enter key confirm from any field */}
            <button type="submit" hidden />
        </form>,
        content,
    )
}

export default SweetAlert
