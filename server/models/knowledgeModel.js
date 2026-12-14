import mongoose from "mongoose";

const knowledgeSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
    },

    content: {
        type: String,
        required: true,
    },

    embedding: {
        type: [Number],
        required: true,
    },
});

const Knowledge = mongoose.model("Knowledge", knowledgeSchema);

export default Knowledge;