import { Router } from 'express';

const apiRouter = Router();

apiRouter.use('/{:date}', (req, res, next) => {
    try {
        const { date } = req.params;
        
        let dateObj;
        if (date === undefined) {
            dateObj = new Date();
        } else if (/^-?\d+$/.test(date)) {
            dateObj = new Date(Number(date));
        } else {
            dateObj = new Date(date);
        }

        const unix = dateObj.getTime();

        if (isNaN(unix)) throw new Error('Invalid Date');

        const utc = dateObj.toUTCString();
        return res.json({ unix, utc });
    } catch (err) {
        return next(err);
    }
});

export default apiRouter;
