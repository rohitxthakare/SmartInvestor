import dotenv from "dotenv";
import connectDB from "./config/mongodb.js";
import Opp from "./models/oppModel.js";
import processOpp from "./utils/processOpp.js";

dotenv.config();

const opps = [
    {
        id: "OPP-101",
        name: "Bengaluru Cold Storage Fund",
        unitPrice: 25000,
        unitsLeft: 40,
        expectedReturnPercent: "9-11",
        risk: "Low",
        lockInMonths: 24,
        exit: "Units can be sold back only after the lock-in, subject to buyer availability.",
    },
    {
        id: "OPP-102",
        name: "Vintage Whisky Cask Pool",
        unitPrice: 50000,
        unitsLeft: 3,
        expectedReturnPercent: "12-16",
        risk: "Medium",
        lockInMonths: 60,
        exit: "No early exit.",
    },
    {
        id: "OPP-103",
        name: "Indie Film Slate 2027",
        unitPrice: 10000,
        unitsLeft: 500,
        expectedReturnPercent: "0-30",
        risk: "High",
        lockInMonths: 36,
        exit: "Returns depend on box office. Capital can be lost.",
    },
];

const seed = async () => {
    try {
        await connectDB();

        await Opp.deleteMany({});
        const savedOpps = await Opp.insertMany(opps);

        for (const opp of savedOpps) {
            await processOpp(opp);
        }

        console.log("Opportunities and knowledge seeded");

    } catch (error) {
        console.error("Seeding error");
    }
};

export default seed;