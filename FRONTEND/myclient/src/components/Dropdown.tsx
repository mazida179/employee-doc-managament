import React from 'react'
import { NavLink } from 'react-router-dom'


type PropType = {

    content:{
        dropdownItems: { label: string, linkTo: string }[],
        background?:string
    }
}

function Dropdown({content}:PropType) {

    const [isOpen, setIsOpen] = React.useState<boolean>(false)

    const toggleDropdown = () => {

        setIsOpen(!isOpen)
    }

    return (
        <>
        <div className="flex flex-col justify-start relative">

            <button type="button" onClick={toggleDropdown} className="cursor-pointer text-start">{isOpen ? '▲' : '▼'}</button>

            {isOpen &&
                <div className='w-50  rounded-sm absolute top-10 right-0'>
                    <ul style={{ background: content.background ? content.background : '' }} >
                        {content.dropdownItems && content.dropdownItems.map(item => {

                            return <li key={item.label} className='border-b mt-1 p-2 hover:bg-blue-700 '><NavLink to={item.linkTo} className='text-wrap text-white block '>{item.label}</NavLink></li>
                        })}
                    </ul>
                </div>
            }
        </div>


        </>
    )
}

export default Dropdown