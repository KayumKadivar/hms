const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const apiLogFile = path.join(logsDir, 'api.log');
const errorLogFile = path.join(logsDir, 'error.log');

const writeLog = (filePath, line) => {
  fs.appendFile(filePath, line + '\n', (err) => {
    if (err) console.error('Failed to write log:', err);
  });
};

const apiLogger = (req, res, next) => {
  const start = Date.now();
  let errorMessage = '';

  const originalJson = res.json.bind(res);
  res.json = (body) => {
    if (res.statusCode >= 400 && body?.message) {
      errorMessage = body.message;
    }
    return originalJson(body);
  };

  res.on('finish', () => {
    const duration = Date.now() - start;
    const timestamp = new Date().toISOString();
    const user = req.user?.username || 'guest';
    const baseLine = `[${timestamp}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms (user: ${user})`;
    const logLine = errorMessage ? `${baseLine} | ERROR: ${errorMessage}` : baseLine;

    if (res.statusCode >= 400) {
      console.error(logLine);
      writeLog(errorLogFile, logLine);
    } else {
      console.log(logLine);
    }

    writeLog(apiLogFile, logLine);
  });

  next();
};

const errorLogger = (err, req, res, _next) => {
  const timestamp = new Date().toISOString();
  const user = req.user?.username || 'guest';
  const logLine = `[${timestamp}] ${req.method} ${req.originalUrl} 500 (user: ${user}) | UNHANDLED ERROR: ${err.message}\n${err.stack}`;

  console.error(logLine);
  writeLog(errorLogFile, logLine);
  writeLog(apiLogFile, `[${timestamp}] ${req.method} ${req.originalUrl} 500 (user: ${user}) | ERROR: ${err.message}`);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
};

module.exports = { apiLogger, errorLogger };
