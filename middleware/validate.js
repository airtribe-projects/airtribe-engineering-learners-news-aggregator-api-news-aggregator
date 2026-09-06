/**
 * Middleware factory that validates request body against a Zod schema.
 * @param {import('zod').ZodSchema} schema - Zod validation schema
 * @returns {import('express').RequestHandler} Express middleware
 */
const validate = (schema) => {
    return (req, res, next) => {
        if (!req.body || typeof req.body !== 'object') {
            return res.status(400).json({
                error: 'Request body is required and must be a valid JSON object'
            });
        }

        const result = schema.safeParse(req.body);

        if (!result.success) {
            const errorDetails = result.error.issues.map((issue) => ({
                field: issue.path.join('.'),
                message: issue.message
            }));

            return res.status(400).json({
                error: errorDetails[0]?.message || 'Validation failed',
                details: errorDetails
            });
        }

        // Assign sanitized & validated data back to req.body
        req.body = result.data;
        next();
    };
};

module.exports = validate;
