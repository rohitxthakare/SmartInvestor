import Link from "next/link";

const Navbar = () => {
    return (
        <header className="border-b border-gray-200 bg-white">
            <nav className="mx-auto flex max-w-4xl flex-row items-center justify-between px-4 py-4">
                <div className="text-2xl font-medium text-gray-900">
                    SmartInvestor
                </div>

                <Link
                    href="/assistant"
                    className="text-sm text-gray-600 hover:text-blue-600"
                >
                    Assistant
                </Link>
            </nav>
        </header>
    );
};

export default Navbar;