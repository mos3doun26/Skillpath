import Marquee from "react-fast-marquee"
import { heroLogos } from "../constant/data"
import { RiPauseCircleLine, RiPlayFill } from "@remixicon/react"

const Hero = () => {
    return (
        <div className="px-4 mt-15 text-center">
            <div className="relative bg-white-99 flex flex-col md:flex-row justify-center items-center gap-2 p-4 rounded-sm mx-6">
                <img src="/images/shape-1.png" className="absolute -top-10 -left-8" />
                <img src="/images/shape-2.png" className="w-10" />
                <p className="font-bold text-2xl text-center"><span className="text-orange-50">Unlock</span> Your Creative Potential</p>
            </div>

            <p className="text-2xl font-medium my-6">With Online Deisgn and Development Courses.</p>
            <p>Learn from Industry Experts and Enhnace your skills.</p>
            <div className="flex gap-4 my-6 justify-center flex-col sm:flex-row">
                <button className="primary-btn md:max-w-84">Explore Coursers</button>
                <button className="secondary-btn md:max-w-84">View Pricing</button>
            </div>
            <div className="relative">
                <Marquee pauseOnHover={true} autoFill={true}>
                    <div className="flex gap-6 my-6 justify-center items-center">
                        {
                            heroLogos.map(logo =>
                                <img key={logo.id} src={logo.item} className={`ml-4 w-${logo.width}`} />
                            )
                        }
                    </div>
                </Marquee>
                {/* left grandient */}
                <div className="absolute w-24 h-full top-0 left-0 bg-gradient-to-r from-white-97 via-white-97/80 to-transparent z-10"></div>
                {/* right grandient */}
                <div className="absolute w-24 h-full top-0 right-0 bg-gradient-to-l from-white-97 via-white-97/80 to-transparent z-10"></div>

            </div>

            <div className="relative">
                <img src="/images/hero-banner.png" className="w-full max-w-[700px] mx-auto rounded-xl aspect-video" />
                <div className="play-btn absolute top-1/2 left-1/2 bg-white-97 p-2 rounded-full">
                    <RiPlayFill />
                </div>
            </div>
        </div>
    )
}

export default Hero