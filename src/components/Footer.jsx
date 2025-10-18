import { contactInfo, footerLists, socialIcons } from "../constant/data"

const Footer = () => {
    return (
        <footer className="bg-white p-6 ">
            <div className="flex flex-col sm:flex-row flex-wrap sm:justify-evenly gap-8">

                <div className="flex flex-col gap-2">
                    <img src="/images/logo.png" className="w-36" />
                    {
                        contactInfo.map(item =>
                            <div key={item.id} className="flex gap-2">
                                <item.icon key={item.id} />
                                <span>{item.label}</span>
                            </div>
                        )
                    }
                </div>

                {
                    footerLists.map(list =>
                        <div key={list.id} className="flex flex-col">
                            <span className="font-semibold">{list.title}</span>
                            {
                                list.links.map((item, index) =>
                                    <span key={index} className="hover:text-orange-50">{item.label}</span>
                                )
                            }
                        </div>
                    )
                }

                <div>
                    <div className="font-semibold mb-4">Social profiles</div>
                    <div className="flex gap-2">
                        {
                            socialIcons.map(icon =>
                                <div key={icon.id} className="p-2 bg-gray-100 rounded-lg hover:shadow-gray-400 hover:shadow-sm">
                                    <icon.icon />
                                </div>
                            )
                        }
                    </div>
                </div>
            </div>

            <div className="text-center p-2 mt-4 md:text-lg">
                <span>&copy; 2025 Skillbridge. All rights reserved.</span>
            </div>

        </footer>
    )
}

export default Footer