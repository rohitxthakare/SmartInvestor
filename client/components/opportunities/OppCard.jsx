const OppCard = ({ opp }) => {
    return (
        <article className="w-full border border-gray-200 bg-white p-5">

            <div className="flex justify-between">
                <div className="flex flex-col gap-2">
                    <h3 className="text-base text-gray-900">
                        {opp.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                        {opp.id}
                    </p>
                </div>

                <span
                    className="h-fit px-3 py-1 text-xs bg-gray-100 text-gray-700"
                >
                    {opp.risk} Risk
                </span>
            </div>

            <div className="my-4 flex flex-col gap-3 border-y border-gray-100 py-4">

                <div>
                    <p className="text-sm text-gray-500">Unit Price</p>
                    <p className="mt-1 text-sm text-gray-900">
                        ₹{opp.unitPrice}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">Expected Return</p>
                    <p className="mt-1 text-sm text-gray-900">
                        {opp.expectedReturnPercent}%
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">Available Units</p>
                    <p className="mt-1 text-sm text-gray-900">
                        {opp.unitsLeft}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">Lock-in Period</p>
                    <p className="mt-1 text-sm text-gray-900">
                        {opp.lockInMonths} months
                    </p>
                </div>
            </div>

            <div>
                <h4 className="text-sm text-gray-800">
                    Exit Information
                </h4>

                <p className="mt-1 text-sm text-gray-600">
                    {opp.exit}
                </p>
            </div>
        </article>
    );
};

export default OppCard;