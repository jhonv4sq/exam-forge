import type { TFunction } from 'i18next'
import Swal from 'sweetalert2'

type RoundOptions = {
    isRandom: boolean
    count: number
}

const DEFAULT_COUNT = 10

const RADIO =
    'flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-white/15 px-3 py-2 has-checked:border-blue-400 has-checked:bg-blue-400/15 has-focus-visible:border-blue-400'

/** Asks how the round should be. Undefined if the user cancels */
const askRound = async (t: TFunction<'global'>, total: number): Promise<RoundOptions | undefined> => {
    const { value } = await Swal.fire<RoundOptions>({
        title: t('study.setup-title'),
        html: `
            <form id="round-form" class="grid gap-5 text-left text-base" novalidate>
                <fieldset class="grid gap-2 sm:grid-cols-2">
                    <legend class="mb-2">${t('study.order')}</legend>
                    <label class="${RADIO}">
                        <input type="radio" name="order" value="random" class="size-4 accent-blue-400" checked>
                        ${t('study.random')}
                    </label>
                    <label class="${RADIO}">
                        <input type="radio" name="order" value="sorted" class="size-4 accent-blue-400">
                        ${t('study.sorted')}
                    </label>
                </fieldset>
                <label class="grid gap-2">
                    ${t('study.how-many', { total })}
                    <input
                        type="number" name="count" inputmode="numeric" min="1" max="${total}"
                        value="${Math.min(DEFAULT_COUNT, total)}"
                        class="min-h-11 w-full rounded-lg border border-white/15 bg-slate-900/50 px-4 py-2 outline-none focus:border-blue-400"
                    >
                </label>
            </form>`,
        background: '#1a222d',
        color: '#e2e8f0',
        confirmButtonText: t('study.start'),
        confirmButtonColor: '#2563eb',
        cancelButtonText: t('study.cancel'),
        cancelButtonColor: '#475569',
        customClass: { validationMessage: 'bg-red-950! text-red-200!' },
        showCancelButton: true,
        reverseButtons: true,
        focusConfirm: false,
        didOpen: (popup) => {
            // Enter key in the form
            popup.querySelector('#round-form')?.addEventListener('submit', (event) => {
                event.preventDefault()
                Swal.clickConfirm()
            })
        },
        preConfirm: () => {
            const form = Swal.getPopup()?.querySelector<HTMLFormElement>('#round-form')
            if (!form) return false

            const data = new FormData(form)
            const count = Number(data.get('count'))

            if (!Number.isInteger(count) || count < 1 || count > total) {
                Swal.showValidationMessage(t('study.invalid-count', { total }))
                return false
            }

            return { isRandom: data.get('order') === 'random', count }
        },
    })

    return value
}

export default askRound
