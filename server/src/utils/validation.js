import Joi from 'joi';

export const cardValidation = {
  create: Joi.object({
    text: Joi.string().min(1).max(500).required(),
    column: Joi.string().valid('todo', 'active', 'completed').required()
  }),
  
  update: Joi.object({
    text: Joi.string().min(1).max(500),
    column: Joi.string().valid('todo', 'active', 'completed')
  }).min(1)
};

export const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: error.details[0].message
      });
    }
    req.validatedBody = value;
    next();
  };
};