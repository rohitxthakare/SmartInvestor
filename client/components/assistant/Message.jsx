const Message = ({ message }) => {
    const isUser = message.role === "user";

    const formatContent = (content = "") => {
        let result = [];
        let text = "";
        let keyCount = 0;

        for (let i = 0; i < content.length; i++) {
            if (content[i] === "\n") {
                result = [...result, text, <br key={keyCount++} />];
                text = "";
            } else {
                text += content[i];
            }
        }

        return [...result, text];
    };

    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <div className="border border-gray-200 p-3 text-gray-800">

                <p className="mb-1 text-xs text-gray-500">
                    {isUser ? "You" : "SmartInvestor"}
                </p>

                {isUser && message.title1 && (
                    <p className="mb-1 text-sm text-gray-600">
                        Opportunity 1: {message.title1}
                    </p>
                )}

                {isUser && message.title2 && (
                    <p className="mb-2 text-sm text-gray-600">
                        Opportunity 2: {message.title2}
                    </p>
                )}

                <p className="text-sm">
                    {formatContent(message.content)}
                </p>

            </div>
        </div>
    );
};

export default Message;