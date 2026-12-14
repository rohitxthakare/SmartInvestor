const Form = ({
    question,
    setQuestion,
    title1,
    setTitle1,
    title2,
    setTitle2,
    onSubmit,
    loading,
    disabled,
}) => {
    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit();
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <div>
                <label className="mb-1 block text-sm text-gray-700">
                    Opportunity 1 (Optional)
                </label>

                <input
                    type="text"
                    value={title1}
                    onChange={(e) => setTitle1(e.target.value)}
                    placeholder="Enter opportunity title"
                    disabled={loading || disabled}
                    className="w-full border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm text-gray-700">
                    Opportunity 2 (Optional)
                </label>

                <input
                    type="text"
                    value={title2}
                    onChange={(e) => setTitle2(e.target.value)}
                    placeholder="Enter opportunity title"
                    disabled={loading || disabled}
                    className="w-full border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm text-gray-700">
                    Your Question
                </label>

                <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask something about investment opportunities..."
                    disabled={loading || disabled}
                    className="w-full border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100"
                />
            </div>

            <button
                type="submit"
                disabled={loading || disabled || !question.trim()}
                className="bg-blue-600 px-5 py-2 text-sm text-white disabled:bg-gray-400"
            >
                {loading ? "Loading..." : "Ask SmartInvestor"}
            </button>
        </form>
    );
};

export default Form;