import { RiArrowRightUpLongLine } from "@remixicon/react"
import { benefitItems } from "../constant/data"
import Title from "./Title"

const Benefits = () => {
    return (
        <section>

            <Title
                title="Benefits"
                text="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
                linkText="View All"
                link="#pricing"
            />
            <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
                {benefitItems.map(item =>
                    <div key={item.id} className="bg-white flex flex-col items-center p-4 rounded-sm items-center gap-4">

                        <img src={item.icon} className="bg-orange-75 py-2 px-8 rounded-lg" />

                        <div className="text-center">
                            <span className="text-xl font-semibold">{item.title}</span>
                            <p>{item.text}</p>
                        </div>

                        <button className="text-orange-50 shadow-sm p-2 rounded-sm ml-auto mt-auto hover:text-white hover:bg-orange-50 transition delay-150 ">
                            <RiArrowRightUpLongLine size={26} />
                        </button>
                    </div>
                )}
            </div>
        </section>
    )
}

export default Benefits