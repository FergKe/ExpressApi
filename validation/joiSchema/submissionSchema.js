import Joi from "joi";

const submissionSchema = Joi.object({
    challengeId: Joi.string()
        .alphanum()
        .min(3)
        .max(20)
        .required(),
    
    lang: Joi.string()
        .valid('py', 'js')
        .required(),
        
    code: Joi.string()
        .min(3)
        .max(500)
        .required()
});

export default submissionSchema;