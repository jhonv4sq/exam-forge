import type { ReactNode } from 'react'

type SidebarProps = {
    id: string
    label: string
    open: boolean
    onClose: () => void
    children?: ReactNode
}

const Sidebar = ({ id, label, open, onClose, children }: SidebarProps) => {
    return (
        <>
            {/* On small screens the menu covers the page: tapping outside closes it */}
            {open && <div className="fixed inset-0 z-10 bg-black/50 lg:hidden" onClick={onClose} />}
            <aside
                id={id}
                aria-label={label}
                inert={!open}
                className={`sidebar fixed bottom-0 left-0 z-10 w-72 max-w-[85vw] overflow-y-auto border-r border-white/15 bg-gray-900/95 transition-transform duration-200 ${open ? '' : '-translate-x-full'}`}
            >
                {children}
            </aside>
        </>
    )
}

export default Sidebar
