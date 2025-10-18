const Title = ({ title, text, linkText, link }) => {
    return (
        <div className="my-6">
            <h2 className="font-bold text-2xl mb-3">{title}</h2>
            <div className="flex flex-col flex-wrap items-center gap-4 md:flex-row">
                <p className="md:w-6/8 mr-auto">{text}</p>
                <a className="secondary-btn self-start" href={link}>{linkText}</a>
            </div>
        </div>
    )
}

export default Title