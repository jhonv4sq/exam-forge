import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Button from './Button'

type NavbarProps = {
    /** Shown before the home link */
    menu?: ReactNode
    /** Shown after the home link */
    children?: ReactNode
}

const Navbar = ({ menu, children }: NavbarProps) => {
    const { t, i18n } = useTranslation('global')
    const language = i18n.resolvedLanguage

    return (
        <header className="header sticky top-0 z-20 bg-[#111517] border-b border-blue-400">
            <nav className="w-full mx-auto sm:max-w-[540px] md:max-w-[600px] lg:max-w-[1066px] flex justify-between">
                <div className="flex min-w-0 items-center gap-2">
                    {menu}
                    <Link to="/" className="py-2 font-medium text-white text-base sm:text-lg">
                        {t('navbar.home')}
                    </Link>
                    {children}
                </div>
                <ul className="text-sm flex">
                    <li>
                        <Button
                            text="ES"
                            className="min-h-11 bg-transparent text-gray-400"
                            disabled={language === 'es'}
                            onClick={() => i18n.changeLanguage('es')}
                        />
                    </li>
                    <li>
                        <Button
                            text="EN"
                            className="min-h-11 bg-transparent text-gray-400"
                            disabled={language === 'en'}
                            onClick={() => i18n.changeLanguage('en')}
                        />
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar
