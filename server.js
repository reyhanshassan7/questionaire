const express = require('express');
const path = require('path');
const app = express();

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// 1. Show Login Page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. Handle Login Submission
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "123") {
        res.redirect('/terms'); // Goes to Terms first
    } else {
        res.send("Invalid Login. <a href='/'>Try again</a>");
    }
});

// 3. Show Terms Page
app.get('/terms', (req, res) => {
    res.sendFile(path.join(__dirname, 'terms.html'));
});

// 4. Handle Terms Acceptance -> GO TO QUESTIONS
app.post('/accept-terms', (req, res) => {
    res.redirect('/questions'); // FIX: Redirects to questions, not results
});

// 5. Show Questionnaire Page
app.get('/questions', (req, res) => {
    res.sendFile(path.join(__dirname, 'questions.html'));
});

// 6. Handle Quiz Submission & Calculation
app.post('/submit-quiz', (req, res) => {
    const data = req.body;
    let totalScore = 0;
    for (let i = 1; i <= 10; i++) {
        let val = data[`q${i}`];
        if (val) totalScore += parseInt(val);
    }
    res.redirect(`/results?score=${totalScore}`);
});

// 7. Show Results Page
app.get('/results', (req, res) => {
    res.sendFile(path.join(__dirname, 'results.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});