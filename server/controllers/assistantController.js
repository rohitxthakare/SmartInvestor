import axios from "axios";
import Knowledge from "../models/knowledgeModel.js";
import getEmbedding from "../utils/embedding.js";
import AiLimit from "../models/AiLimit.js";

const LIMIT = 5;

const generate = async (req, res, next) => {
    try {
        const { question, title1, title2 } = req.body;

        if (!question || typeof question !== "string") {
            res.status(400);
            throw new Error("Please enter a question");
        }

        const date = new Date().toLocaleDateString();

        let aiLimit = await AiLimit.findOne({ date });

        if (!aiLimit) {
            aiLimit = await AiLimit.create({ date, limit: 0 });
        }

        if (aiLimit.limit >= LIMIT) {
            res.status(429);
            throw new Error('AI limit over. Your limit resets the next day.');
        }

        aiLimit.limit += 1;
        await aiLimit.save();

        // Combine the question and optional opportunity titles
        const text =
            question +
            "\n" +
            "Opportunity 1: " + (title1 || "Not provided") +
            "\n" +
            "Opportunity 2: " + (title2 || "Not provided");

        // Generate embedding
        const embedding = await getEmbedding(text);

        // Find relevant knowledge using vector search
        const knowledge = await Knowledge.aggregate([
            {
                $vectorSearch: {
                    index: "knowledge_vector_index",
                    path: "embedding",
                    queryVector: embedding,
                    numCandidates: 50,
                    limit: 9
                }
            }
        ]);

        // Prepare context for AI
        let context = "";

        for (const item of knowledge) {
            context = context + item.content + "\n\n";
        }

        if (!context) {
            res.status(404);
            throw new Error("No relevant investment information found");
        }

        // Generate response
        const response = await axios.post(
            `https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ID}/ai/run/@cf/ibm-granite/granite-4.0-h-micro`,
            {
                messages: [
                    {
                        role: "system",
                        content: "You are SmartInvest, an AI investment information assistant.\n\n" +
                            "Your job is to help users understand and compare investment opportunities using only the information provided in the context.\n\n" +
                            "Rules:\n" +
                            "- Explain information in simple, clear language.\n" +
                            "- Never guarantee returns or describe an investment as completely safe.\n" +
                            "- Treat expected returns as estimates, not guaranteed returns.\n" +
                            "- Never invent, assume or add information that is not present in the context.\n" +
                            "- Clearly explain the risk level, expected returns, unit price, available units, lock-in period and exit conditions whenever relevant.\n" +
                            "- Treat each investment opportunity separately. Never transfer information from one opportunity to another.\n" +
                            "- A lock-in period does not automatically mean early exit is possible or impossible.\n" +
                            "- Never assume that an investment allows early exit, withdrawal or resale unless explicitly stated.\n" +
                            "- If an exit policy or any other requested information is missing, clearly say that it is not specified in the available information.\n" +
                            "- When comparing opportunities, compare only facts explicitly available for each opportunity. Do not make unsupported claims about flexibility, certainty or safety.\n" +
                            "- Explain potential losses and important risks honestly.\n" +
                            "- Do not make investment decisions or recommendations on behalf of the user.\n" +
                            "- If the provided context does not contain enough information to answer, clearly acknowledge the limitation instead of guessing.\n" +
                            "- If the user provides one or two opportunity titles, answer only about those specified opportunities.\n" +
                            "- Ignore information about other opportunities in the context when answering a question about specified titles.\n" +
                            "- Never introduce or compare an opportunity whose title was not provided by the user, unless the user explicitly asks for other opportunities.\n" +
                            "- Never interpret a lock-in period as proof that early exit is prohibited. If the exit policy is missing, state that the information is not specified and do not answer yes or no.\n" +
                            "- When the context does not specify an exit policy, never begin the answer with yes or no. Clearly state that the exit policy is not specified in the available information."
                    },
                    {
                        role: "user",
                        content: "Question:\n" + question +
                            "\n\nOpportunity titles provided by the user:\n" +
                            (title1 || "Not provided") + "\n" +
                            (title2 || "Not provided") +
                            "\n\nInvestment information:\n" + context +
                            "\n\nAnswer the user's question using the provided investment information."
                    }
                ],
                max_tokens: 500,
                temperature: 0.3
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.CF_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        res.status(200).json({
            success: true,
            response: response.data.result.choices[0].message.content,
            date,
            limit: LIMIT - aiLimit.limit,
        });

    } catch (error) {
        next(error);
    }
};

export { generate };