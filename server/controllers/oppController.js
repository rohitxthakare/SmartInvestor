import Opp from "../models/oppModel.js";

const getOpps = async (req, res, next) => {
    try {
        const opps = await Opp.find({});

        res.status(200).json({
            success: true,
            opps
        });
    } catch (error) {
        next(error);
    }
};

export { getOpps };