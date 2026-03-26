import Joi from "joi";

const signUpSchema = Joi.object({
    username: Joi.string()
        .alphanum()
        .min(3)
        .max(20)
        .required(),
    
    password: Joi.string()
        .min(8)
        .max(20)
        .required(),
    
    email: Joi.string()
        .min(6)
        .max(30)
        .required(),
    
    repeatPassword: Joi.ref('password'),
            
});

export default signUpSchema;