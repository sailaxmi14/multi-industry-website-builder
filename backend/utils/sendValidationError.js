// 400 response that lists every invalid field
const sendValidationError = (res, error) => {
  return res.status(400).json({
    success: false,
    message: "Validation failed",
    errors: error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message
    }))
  });
};

export default sendValidationError;
