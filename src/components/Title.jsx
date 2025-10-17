const Title = ({ title, text, linkText, link }) => {
    return (
        <div className="my-6">
            <h2 className="font-bold text-2xl mb-3">{title}</h2>
            <div className="flex flex-col items-center gap-4 md:flex-row">
                <p>{text}</p>
                <a className="secondary-btn self-start md:h-[55px] md:w-[200px]" href={link}>{linkText}</a>
            </div>
        </div>
    )
}

export default Title