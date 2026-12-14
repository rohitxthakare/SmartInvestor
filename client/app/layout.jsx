import "./globals.css";

export const metadata = {
    title: "SmartInvestor",
    description: "AI-powered investment assistant",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    );
}