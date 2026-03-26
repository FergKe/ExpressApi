import { submissionGrading } from "../services/submission.services.js"

export const postSubmission = async (req, res) => {
    try {
        const submission = await submissionGrading(req.body);
        
        if ( !submission ) {
            res.status(404).json({ message: "No Grading" });
        };

        res.status(200).json(submission);
        
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}