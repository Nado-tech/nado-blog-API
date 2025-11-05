const Joi = require('joi');

exports.validatePost = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string().max(100).required(),
    content: Joi.string().required(),
    excerpt: Joi.string().max(200).allow(''),
    slug: Joi.string().lowercase().trim(),
    featuredImage: Joi.string().uri().allow(''),
    isPublished: Joi.boolean(),
    tags: Joi.array().items(Joi.string().trim())
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      error: error.details[0].message
    });
  }
  next();
};

exports.validateUser = (req, res, next) => {
  const schema = Joi.object({
    username: Joi.string().alphanum().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      error: error.details[0].message
    });
  }
  next();
};