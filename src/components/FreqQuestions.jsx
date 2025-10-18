import { useState } from "react"
import { faqItems } from "../constant/data"
import Question from "./Question"
import { RiAddLine } from "@remixicon/react"
import Title from "./Title"


const FreqQuestions = () => {
    const [openId, setOpenId] = useState(null)


    return (
        <section className="bg-white px-6 py-4 grid gap-2 justify-center md:grid-cols-2">
            <Title
                title="Frequently Asked Questions"
                text="Still you have any questions? Contact our Team via support@skillbridge.com"
                linkText="Se All FAQ's"
                link="#"
            />
            <div className="grid my-6 gap-6 border-1 border-gray-300 p-4 rounded-sm">
                {/* Qustions here */}
                {
                    faqItems.map(question =>
                        <Question question={question} openId={openId} setOpenId={setOpenId} />
                    )
                }
            </div>
        </section>
    )
}

export default FreqQuestions



// <div div key = { question.id } className = "border-b-1 border-gray-300 pb-2" >
//                         <div className="flex justify-between items-center">
//                             <h3 className="font-semibold text-xl">{question.title}</h3>
//                             <button
//                                 onClick={() => handleClick(question.id)}
//                                 className="p-1 bg-orange-75 rounded-lg"
//                             >
//                                 <RiAddLine className={`${openId === question.id && "rotate-45"} transition duration-100 delay-50`} />
//                             </button>
//                         </div>
//                         <p className={`mt-4 ${openId === question.id ? "block" : "hidden"} transition-all durtion-100 delay-50`}>{question.text}</p>
//                     </div >