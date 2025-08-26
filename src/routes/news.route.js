import { Router } from "express";

const router = Router();

router.get('/news', (req, res) => {
    res.send('News route');
});

export default router;
