import express from "express";
import cors from "cors";
import apiRouter from "./routers/api.router.js";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
	res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line
app.use('/api', apiRouter);
app.use((err, req, res, next) => {
	if (err.message === 'Invalid Date') {
		return res.status(400).json({ error: err.message });
	} else {
		return res.status(500).json({ error: err.message });
	}
});
// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
	console.log("Your app is listening on port " + listener.address().port);
});
