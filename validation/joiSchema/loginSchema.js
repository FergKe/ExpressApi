import Joi from "joi";

const loginSchema = Joi.object({
    username: Joi.string()
        .min(3)
        .max(30)
        .required(),
    
    password: Joi.string()
        .min(8)
        .max(20)
        .required(),
    
    email: Joi.string()
        .min(6)
        .max(30)
        .required(),
    
    role: Joi.string().valid('coder', 'manager').optional(),

        
});

export default loginSchema;