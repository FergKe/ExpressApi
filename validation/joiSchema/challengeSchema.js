import Joi from "joi";

const challengeSchema = Joi.object({
    title: Joi.string()
        .alphanum()
        .min(3)
        .max(20)
        .required(),
    
    category: Joi.string()
        .valid(
            'Strings',
            'Algorithms',
            'Logic'
        )
        .required(),
    
    description: Joi.string()
        .min(2)
        .max(500)
        .required(),

    level: Joi.string()
        .valid(
            'easy',
            'medium',
            'hard'
        )
        .required(),
    
    code: Joi.object({
        function_name: Joi.string()
            .min(3)
            .max(30)
            .required(),
        
        code_text: Joi.array().items(
            Joi.object({
                language: Joi.string()
                    .valid('py', 'js')
                    .required(),
                text: Joi.string()
                    .min(3)
                    .max(100)
                    .required(),
            }).required()
        ).required(),
        inputs: Joi.array().items(
            Joi.object({
                name: Joi.string()
                    .min(1)
                    .max(30),
                type: Joi.string()
                    .required()
            })
        )
    }),
    

    tests: Joi.array().items(
        Joi.object({
            weight: Joi.number()
                .min(0.1)
                .max(1)
                .required(),
            inputs:Joi.array().items(
                Joi.object({
                    name: Joi.string()
                        .min(1)
                        .max(10)
                        .required(),
                    value: Joi.number()
                        .min(1)
                        .max(10)
                        .required()
                }).required(),
            ).required(),
                output: Joi.number()
                    .min(0)
                    .max(1000)
                    .required()
        }).required()

    ).required(),
     
});

export default challengeSchema;