import submissionSchema from "./joiSchema/submissionSchema.js"

export const submissionValidation = (req, res, next) => {

        const { error, value } = submissionSchema.validate(req.body);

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