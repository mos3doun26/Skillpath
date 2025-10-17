import { testimonialsItems } from "../constant/data"
import Title from "./Title"
import { Swiper, SwiperSlide } from "swiper/react"
import 'swiper/css';
import { Autoplay, Navigation } from "swiper/modules";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";

const Testimonials = () => {
    return (
        <section>
            <Title
                title="Our Testimonials"
                text="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
                linkText="View all"
                link="#"
            />


            <Swiper
                className="my-16"
                modules={[Navigation, Autoplay]}
                spaceBetween={30}
                breakpoints={{
                    640: {
                        slidesPerView: 1,
                    },
                    768: {
                        slidesPerView: 1.5
                    },
                    1280: {
                        slidesPerView: 2.5
                    }
                }}
                loop={true}
                navigation={{
                    prevEl: ".prev-testimonial",
                    nextEl: ".next-testimonial"
                }}
            >
                {
                    testimonialsItems.map(item =>
                        <SwiperSlide key={item.id} className="bg-white p-4 ">
                            <p className="font-medium pb-2 mb-4 border-b-1 border-grey-15 h-[200px]">{item.text}</p>
                            <div className="flex gap-2 items-center">
                                <img src={item.img} className="rounded-sm" />
                                <span className="font-semibold">{item.author}</span>
                                <button className="secondary-btn ml-auto">Read Full Story</button>
                            </div>
                        </SwiperSlide>

                    )
                }
            </Swiper>

            <div className="flex justify-center gap-4 mb-10">
                <button className="prev-testimonial bg-orange-70 p-1 rounded-lg hover:bg-orange-75 transition">
                    <RiArrowLeftLine />
                </button>
                <button className="next-testimonial bg-orange-70 p-1 rounded-lg hover:bg-orange-75 transition">
                    <RiArrowRightLine />
                </button>
            </div>
        </section >
    )
}

export default Testimonials