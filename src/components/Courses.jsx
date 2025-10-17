import { coursesSecItems } from "../constant/data"
import Title from "./Title"

const Courses = () => {
    return (
        <section >

            <Title
                title="Our Courses"
                text="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
                linkText="View all"
            />
            <div className="grid gap-6 md:grid-cols-2">
                {coursesSecItems.map(item =>
                    <div key={item.id} className="flex flex-col gap-3 bg-white p-4 rounded-sm">
                        <img src={item.img} className="w-full objec-cover" />
                        <div className="flex gap-2 flex-wrap items-center">
                            {
                                item.tags.map((tag, index) =>
                                    <span key={index} className="bg-orange-97 border-orange-75 border-1 p-2 rounded-sm">{tag.tag}</span>
                                )
                            }
                            <span className="ml-auto font-semibold text-sm">{item.instructor}</span>
                        </div>

                        <h3 className="text-xl">{item.title}</h3>
                        <p>{item.text}</p>
                        <button className="secondary-btn"> Get it now</button>
                    </div>
                )}
            </div>
        </section>
    )
}

export default Courses