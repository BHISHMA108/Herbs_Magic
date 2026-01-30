const logWebRequest = require("../routes/controllers/User/logsController/logWebRequest");

const logMiddleware = async (req, res, next) => {
  // Hook into the response end to log once status is known
  const originalSend = res.send;
  res.send = function (...args) {
    logWebRequest(req, res, res.statusCode);
    res.send = originalSend;
    return res.send(...args);
  };

  next();
};

module.exports = logMiddleware;