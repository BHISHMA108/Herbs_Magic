const env = require('dotenv');
env.config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');
const prometheus = require('prom-client');
const responseTime = require('response-time');
const logMiddleware = require('./middleware/logMiddleware')

const app = express();

const metrics = prometheus.collectDefaultMetrics({ register: prometheus.register });
const resResTime = new prometheus.Histogram({
  name: "http_express_req_res_time",
  help: "Tells how much time is taken by a request and response",
  labelNames: ["method", "route", "status_code"],
  buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 30, 60]
});
const totalReqCount = new prometheus.Counter({
  name: "total_req_count",
  help: "Total number of requests"
});

app.use(cors({
  origin: "http://localhost:3000",
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(responseTime((req, res, time) => {
  totalReqCount.inc();
  resResTime.labels({
    method: req.method,
    route: req.url,
    status_code: res.statusCode
  }).observe(time);
}));

app.use(logMiddleware);

app.use(express.json({ limit: "50mb", extended: true }));
app.use(express.urlencoded({ limit: "50mb", extended: true, parameterLimit: 50000 }));


app.use(express.static(path.join(__dirname, 'dist')));
app.use(express.static(path.join(__dirname, 'public')));


app.get('/sitemap.xml', (req, res) => {
  res.set('Content-Type', 'application/xml');
  res.sendFile(path.join(__dirname, 'public', 'sitemap.xml'));
});

app.get('/sitemap.html', (req, res) => {
  res.set('Content-Type', 'text/html');
  res.sendFile(path.join(__dirname, 'public', 'sitemap.html'));
});

app.get('/google20f410a04be5ab35.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'google20f410a04be5ab35.html'));
});


app.use(require('./routes/faqRoutes'));
app.use(require('./routes/ingredientRoutes'));
app.use(require('./routes/productRoutes'));
app.use(require('./routes/blogRoutes'));
app.use(require('./routes/productDomainRoutes'));
app.use(require('./routes/productTypeRoutes'));
app.use(require("./routes/inventoryOps"));
app.use(require("./routes/userRoutes"));
app.use(require("./payments/orders"));
app.use(require("./payments/verify"));
app.use(require("./routes/verification/emailVerification"));
app.use(require("./routes/verification/whatsappOtp"));
app.use(require("./routes/admin/salesRoutes"));
app.use(require("./routes/expectedDelivery"));
app.use(require("./routes/tickerTapeRoutes"));
app.use(require("./routes/offersRoutes"));
app.use(require("./routes/feedback"));
app.use(require("./routes/aboutUs"));
app.use(require("./routes/awsS3Routes"));
app.use(require('./routes/addressRoutes'));
app.use("/api/wishlist", require("./routes/wishlistRoutes"));
app.use(require("./routes/registration"))

const PORT = process.env.PORT || 5000;
const DB = process.env.DB;

mongoose.connect(DB, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => console.error('Error connecting to MongoDB:', error));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
