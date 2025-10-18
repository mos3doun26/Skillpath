import { RiAddLine } from "@remixicon/react"
import { useState } from "react"

const Question = ({ question, setOpenId, openId }) => {
    const { id, title, text } = question

    const handleClick = () => {
        // if the same question is clicked(same id) then will turn openId in parent to null to close the question
        // if not the same id then will return the id of the question to open it (new one needed to open)
        setOpenId(openId === id ? null : id)
    }

    return (
        <div className="border-b-1 border-gray-300 pb-2">
            <div className="flex justify-between items-center">
                <h3 className="font-semibold text-xl">{title}</h3>
                <button
                    onClick={() => handleClick()}
                    className="p-1 bg-orange-75 rounded-lg"
                >
                    <RiAddLine className={`${openId === id && "rotate-45"} transition duration-200 delay-50`} />
                </button>
            </div>
            <p className={`mt-4 ${openId === id ? "max-h-[200px]" : "max-h-0"} pl-4 text-base overflow-y-hidden transition-all durtion-100 delay-50`}>{text}</p>
        </div>
    )
}

export default Question