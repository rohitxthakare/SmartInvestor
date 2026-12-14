import axios from "axios";

const getEmbedding = async (text) => {
    const response = await axios.post(
        `https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ID}/ai/run/@cf/baai/bge-small-en-v1.5`,
        {
            text: [text],
        },
        {
            headers: {
                Authorization: `Bearer ${process.env.CF_API_KEY}`,
                "Content-Type": "application/json",
            },
        }
    );

    return response.data.result.data[0];
};

export default getEmbedding;