export const requireAdminKey = (request, response, next) => {
  const configuredKey = process.env.ADMIN_DASHBOARD_KEY;
  const requestKey = request.header('x-admin-key');

  if (!configuredKey) {
    const error = new Error('ADMIN_DASHBOARD_KEY is not configured on the server.');
    error.statusCode = 500;
    next(error);
    return;
  }

  if (requestKey !== configuredKey) {
    const error = new Error('Unauthorized project publish attempt.');
    error.statusCode = 401;
    next(error);
    return;
  }

  next();
};

