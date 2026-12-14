import Knowledge from "../models/knowledgeModel.js";
import getEmbedding from "./embedding.js";

const processOpp = async (opp) => {
    const chunks = [
        opp.name + ". Unit price: ₹" + opp.unitPrice + ". Available units: " + opp.unitsLeft + ".",

        opp.name + ". Expected return: " + opp.expectedReturnPercent + "%. Risk level: " + opp.risk + ".",

        opp.name + ". Lock-in period: " + opp.lockInMonths + " months. Exit information: " + opp.exit + "."
    ];

    await Knowledge.deleteMany({ id: opp.id });

    for (const content of chunks) {
        const embedding = await getEmbedding(content);

        await Knowledge.create({
            id: opp.id,
            content,
            embedding
        });
    }

    console.log("Knowledge created for " + opp.name);
};

export default processOpp;