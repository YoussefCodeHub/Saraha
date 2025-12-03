const validationMiddleware = (schema) => {
  return (req, res, next) => {
    const sources = ["body", "params", "query", "headers", "file"];
    const errors = [];

    for (const key of sources) {
      if (schema[key]) {
        const { error } = schema[key].validate(req[key], {
          abortEarly: false,
          allowUnknown: false,
        });

        if (error)
          errors.push(...error.details.map((d) => `${key}: ${d.message}`));
      }
    }

    if (errors.length > 0)
      return next(new Error(errors.join(" | "), { cause: 400 }));

    next();
  };
};

export default validationMiddleware;
