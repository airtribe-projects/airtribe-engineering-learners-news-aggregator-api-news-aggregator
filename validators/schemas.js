const { z } = require('zod');

const registerSchema = z.object({
    name: z
        .string({ invalid_type_error: 'Name must be a string' })
        .trim()
        .min(1, 'Name cannot be empty')
        .optional(),
    email: z
        .string({
            required_error: 'Email is required',
            invalid_type_error: 'Email must be a string'
        })
        .trim()
        .min(1, 'Email is required')
        .email('Invalid email format'),
    password: z
        .string({
            required_error: 'Password is required',
            invalid_type_error: 'Password must be a string'
        })
        .min(6, 'Password must be at least 6 characters long'),
    preferences: z
        .array(
            z.string({ invalid_type_error: 'Preference item must be a string' }).trim().min(1, 'Preference item cannot be empty'),
            { invalid_type_error: 'Preferences must be an array of strings' }
        )
        .optional()
});

const loginSchema = z.object({
    email: z
        .string({
            required_error: 'Email is required',
            invalid_type_error: 'Email must be a string'
        })
        .trim()
        .min(1, 'Email is required')
        .email('Invalid email format'),
    password: z
        .string({
            required_error: 'Password is required',
            invalid_type_error: 'Password must be a string'
        })
        .min(1, 'Password is required')
});

const preferencesSchema = z.object({
    preferences: z.array(
        z.string({ invalid_type_error: 'Preference item must be a string' }).trim().min(1, 'Preference item cannot be empty'),
        {
            required_error: 'Preferences are required',
            invalid_type_error: 'Preferences must be an array of strings'
        }
    )
});

module.exports = {
    registerSchema,
    loginSchema,
    preferencesSchema
};
