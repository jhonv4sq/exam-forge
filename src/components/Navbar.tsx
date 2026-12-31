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
            {/* Below lg it is as wide as the cards, to line up with them */}
            <nav className="w-full mx-auto max-w-4xl phone-landscape:max-w-none lg:max-w-[1066px] flex justify-between">
                {/* On very narrow screens the options scroll instead of covering the languages */}
                <div className="flex min-w-0 items-center gap-1 max-sm:overflow-x-auto sm:gap-2">
                    {menu}
                    <Link to="/" className="py-2 font-medium text-white text-base sm:text-lg">
                        {t('navbar.home')}
                    </Link>
                    {children}
                </div>
                <ul className="text-sm flex sm:max-lg:-mr-4">
                    <li>
                        <Button
                            text="ES"
                            className="min-h-11 bg-transparent text-gray-400 max-sm:px-2.5!"
                            disabled={language === 'es'}
                            onClick={() => i18n.changeLanguage('es')}
                        />
                    </li>
                    <li>
                        <Button
                            text="EN"
                            className="min-h-11 bg-transparent text-gray-400 max-sm:px-2.5!"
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
