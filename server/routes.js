import express from 'express'
import pool from './db.js'
const router = express.Router()

router.get('/api', (req, res) => {
    res.send('Hello from Express!');
});


router.get('/api/posts', (req, res) => {
    pool.query('SELECT * FROM posts ORDER BY created_at DESC', (error, results, fields) => {
        if (error) {
            res.status(500).send(error);
        } else {
            res.json(results);
        }
    }
    )
});

router.post('/api/posts', (req, res) => {
    const { author_id, content } = req.body;

    if (author_id && content) {
        const query = 'INSERT INTO posts (author_id, content) VALUES (?, ?)';
        pool.query(query, [author_id, content], (error, results) => {
            if (error) {
                console.log(error)
                return res.status(500).json({ error: 'Something went wrong during query insertion.' })
            } else if (results) {
                return res.status(200).json({ message: 'Post was sent successfully!' })
            }
        });

    } else {
        return res.status(400).json({ error: 'Missing fields detected' })
    }
});



router.post('/api/createuser', (req, res) => {
    const { email, password } = req.body;

    if (email && password) {
        const query = 'INSERT INTO users (email, password) VALUES (?, ?)';
        pool.query(query, [email, password], (error, results) => {
            if (error) {
                console.log(error)
                return res.status(500).json({ error: 'Something went wrong during query insertion.' })
            } else if (results) {
                return res.status(200)
            }
        })

     } else {
        return res.status(400).json({ error: 'Missing fields detected' })
    }
});
// Para todas as outras rotas, serve o arquivo index.html do React
//router.get('*', (req, res) => {
//  res.sendFile(path.join(__dirname, '../client/index.html'));
//});

export default router