import type { ReactNode } from 'react'

type LayoutProps = {
    /** Navigation bar of the view, with its side menu if it has one */
    navbar: ReactNode
    children?: ReactNode
    className?: string
}

const Layout = ({ navbar, children, className = '' }: LayoutProps) => {
    return (
        <>
            {navbar}
            <section className={className}>
                <div className="wrappers">{children}</div>
            </section>
        </>
    )
}

export default Layout
