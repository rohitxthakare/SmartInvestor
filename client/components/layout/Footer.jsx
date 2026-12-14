const Footer = () => {
    return (
        <footer className="mt-10 border-t border-gray-200 px-4 py-5">
            <p className="text-center text-sm text-gray-500">
                SmartInvestor - AI-powered investment assistant.
            </p>

            <div className="mt-5 flex flex-col items-center gap-2 text-sm text-gray-600">
                <a href="https://github.com/rohitxthakare/SmartInvestor" target="_blank">
                    GitHub Repository
                </a>

                <a href="mailto:rohitthakare032@gmail.com">
                    Email: rohitthakare032@gmail.com
                </a>

                <p>Location: Maharashtra, India</p>
            </div>
        </footer>
    );
};

export default Footer;