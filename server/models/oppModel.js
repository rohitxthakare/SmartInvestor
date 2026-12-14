import mongoose from "mongoose";

const oppSchema = new mongoose.Schema(
    {
        id: {
            type: String,
            required: true,
            unique: true,
        },

        name: {
            type: String,
            required: true,
        },

        unitPrice: {
            type: Number,
            required: true,
        },

        unitsLeft: {
            type: Number,
            required: true,
        },

        expectedReturnPercent: {
            type: String,
            required: true,
        },

        risk: {
            type: String,
            required: true,
        },

        lockInMonths: {
            type: Number,
            required: true,
        },

        exit: {
            type: String,
            required: true,
        },
    }
);

const Oppo = mongoose.model(
    "Opp",
    oppSchema
);

export default Oppo;