import signUpSchema from "./joiSchema/signUpSchema.js"

export const signUpValidation = (req, res, next) => {

        const { error, value } = signUpSchema.validate(req.body);

        if ( error ) {
            console.log(error.message)
            return res.status(400).json({
                message: "Validation failed",
                errors: error.details.map(detail => detail.message)
            });

        };

        delete value.repeatPassword;
        req.body = value;
        next()
}