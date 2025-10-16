
import { useState } from 'react'
import { navItems } from '../constant/data'
import { RiCloseLine, RiMenuLine } from '@remixicon/react'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <header className='p-4 flex justify-between items-center lg:px-20'>
            <img className='w-38' src='images/logo.png' alt="skill path platform's logo" />

            {/* mobile menu */}
            {
                isOpen ?
                    <div className='bg-white p-6 w-full h-screen fixed top-0 left-0 z-1000 items-center flex flex-col'>
                        <RiCloseLine onClick={() => setIsOpen(false)} className='ml-auto mb-20 hover:fill-orange-50' />
                        <ul className='flex flex-col items-center gap-6'>
                            {
                                navItems.map(item =>
                                    <li key={item.id}>
                                        <a onClick={() => setIsOpen(false)} className='font-semibold text-lg hover:text-orange-50' href={item.href}>{item.label}</a>
                                    </li>
                                )
                            }
                        </ul>
                        <button className='primary-btn '>login</button>
                    </div>
                    : null
            }
            {/* Desktop menu */}
            <ul className='hidden md:flex md:gap-4'>
                {
                    navItems.map(item =>
                        <li>
                            <a className='font-medium hover:text-orange-50' href={item.href}>{item.label}</a>
                        </li>
                    )
                }
            </ul>
            <RiMenuLine className='hover:fill-orange-50 md:hidden' onClick={() => setIsOpen(true)} />
            <button className='primary-btn hidden md:block'>login</button>

        </header>
    )
}

export default Header