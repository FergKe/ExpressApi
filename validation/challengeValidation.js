import challengeSchema from "./joiSchema/challengeSchema.js"

export const challengeValidation = (req, res, next) => {

        const { error, value } = challengeSchema.validate(req.body);

        if ( error ) {
            console.log(error.message)
            return res.status(400).json({
                message: "Validation failed",
                errors: error.details.map(detail => detail.message)
            });

        };

        console.log("This is the validation");
        req.body = value;
        next()

}