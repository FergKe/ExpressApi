import Joi from "joi";

const leaderboardSchema = Joi.number().min(1).max(10).required()

export default leaderboardSchema;