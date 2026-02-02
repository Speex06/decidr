// Decidr - Smart Decision Making for Solopreneurs
class Decidr {
    constructor() {
        this.currentDilemma = '';
        this.currentQuestion = 0;
        this.answers = {};
        this.questions = [
            {
                id: 'financial',
                text: "What's the financial impact?",
                options: [
                    { value: 3, text: "High - $1000+/month or major investment", label: "High Impact" },
                    { value: 2, text: "Medium - $100-1000/month", label: "Medium Impact" },
                    { value: 1, text: "Low - Under $100/month", label: "Low Impact" }
                ]
            },
            {
                id: 'time',
                text: "How much time will this take per week?",
                options: [
                    { value: 3, text: "20+ hours - Almost a part-time job", label: "High Time" },
                    { value: 2, text: "5-20 hours - Significant commitment", label: "Medium Time" },
                    { value: 1, text: "Under 5 hours - Manageable", label: "Low Time" }
                ]
            },
            {
                id: 'alignment',
                text: "How aligned is this with your long-term goals?",
                options: [
                    { value: 3, text: "Perfect fit - Exactly what I want to build", label: "Strong Alignment" },
                    { value: 2, text: "Somewhat - Has benefits but not core focus", label: "Moderate" },
                    { value: 1, text: "Distracted - Off-track from main goals", label: "Poor Alignment" }
                ]
            },
            {
                id: 'reversible',
                text: "Can you undo this decision easily?",
                options: [
                    { value: 3, text: "Yes - Can reverse with minimal cost", label: "Reversible" },
                    { value: 2, text: "Partially - Some effort to undo", label: "Partial" },
                    { value: 1, text: "No - Permanent or expensive to reverse", label: "Permanent" }
                ]
            },
            {
                id: 'gut',
                text: "What's your gut feeling (ignoring logic)?",
                options: [
                    { value: 3, text: "Excited - Can't wait to start", label: "Excited" },
                    { value: 2, text: "Unsure - Mixed feelings", label: "Uncertain" },
                    { value: 1, text: "Dreading - Feels like a chore", label: "Dreading" }
                ]
            }
        ];
        
        this.init();
    }

    init() {
        this.loadHistory();
        this.bindEvents();
    }

    bindEvents() {
        document.getElementById('start-btn').addEventListener('click', () => this.startAnalysis());
        document.getElementById('save-btn').addEventListener('click', () => this.saveDecision());
        document.getElementById('restart-btn').addEventListener('click', () => this.restart());
        
        // Navigation
        document.getElementById('nav-decide').addEventListener('click', () => this.showSection('decide'));
        document.getElementById('nav-history').addEventListener('click', () => this.showSection('history'));
        document.getElementById('nav-patterns').addEventListener('click', () => this.showSection('patterns'));
    }

    startAnalysis() {
        const dilemma = document.getElementById('dilemma-input').value.trim();
        if (!dilemma) {
            alert('Please describe your dilemma first');
            return;
        }
        
        this.currentDilemma = dilemma;
        this.currentQuestion = 0;
        this.answers = {};
        
        document.getElementById('input-card').classList.add('hidden');
        document.getElementById('questions-container').classList.remove('hidden');
        
        this.showQuestion();
    }

    showQuestion() {
        const question = this.questions[this.currentQuestion];
        document.getElementById('question-text').textContent = question.text;
        
        const container = document.getElementById('options-container');
        container.innerHTML = '';
        
        question.options.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = `<strong>${option.label}</strong><br><small>${option.text}</small>`;
            btn.addEventListener('click', () => this.selectAnswer(question.id, option.value));
            container.appendChild(btn);
        });
        
        // Update progress
        const progress = ((this.currentQuestion) / this.questions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
    }

    selectAnswer(questionId, value) {
        this.answers[questionId] = value;
        
        // Visual feedback
        document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
        event.target.closest('.option-btn').classList.add('selected');
        
        // Next question or show result
        setTimeout(() => {
            this.currentQuestion++;
            if (this.currentQuestion < this.questions.length) {
                this.showQuestion();
            } else {
                this.showResult();
            }
        }, 300);
    }

    calculateResult() {
        const scores = Object.values(this.answers);
        const total = scores.reduce((a, b) => a + b, 0);
        const max = scores.length * 3;
        const percentage = (total / max) * 100;
        
        let recommendation, title, text, badgeClass;
        
        if (percentage >= 70) {
            recommendation = 'DO IT';
            title = 'Strong Green Light ⚡';
            text = 'The data is clear: this aligns with your goals, has good ROI potential, and you\'re genuinely excited about it. The risks are manageable. Move fast before you overthink it.';
            badgeClass = 'badge-do';
        } else if (percentage >= 45) {
            recommendation = 'WAIT';
            title = 'Pause & Validate ⏸️';
            text = 'This has potential but there are red flags. Consider a smaller test first, or gather more info. Maybe reduce scope and try a pilot version before full commitment.';
            badgeClass = 'badge-wait';
        } else {
            recommendation = 'SKIP';
            title = 'Red Flag 🚩';
            text = 'The numbers don\'t lie: this is off-track from your goals, requires too much time, or your gut is screaming "no." Protect your focus. Say no and move on to better opportunities.';
            badgeClass = 'badge-skip';
        }
        
        return { recommendation, title, text, badgeClass, percentage, total, max };
    }

    showResult() {
        document.getElementById('questions-container').classList.add('hidden');
        document.getElementById('result-container').classList.remove('hidden');
        
        const result = this.calculateResult();
        
        document.getElementById('recommendation-badge').textContent = result.recommendation;
        document.getElementById('recommendation-badge').className = result.badgeClass;
        document.getElementById('recommendation-title').textContent = result.title;
        document.getElementById('recommendation-text').textContent = result.text;
        document.getElementById('confidence-percent').textContent = `${Math.round(result.percentage)}%`;
        document.getElementById('confidence-fill').style.width = `${result.percentage}%`;
        
        // Factors
        const factorsList = document.getElementById('factors-list');
        factorsList.innerHTML = '';
        
        const factors = [
            { name: 'Financial Impact', score: this.answers.financial },
            { name: 'Time Investment', score: this.answers.time },
            { name: 'Goal Alignment', score: this.answers.alignment },
            { name: 'Reversibility', score: this.answers.reversible },
            { name: 'Gut Feeling', score: this.answers.gut }
        ];
        
        factors.forEach(f => {
            const li = document.createElement('li');
            const indicator = f.score === 3 ? '✓' : f.score === 2 ? '~' : '✗';
            li.textContent = `${indicator} ${f.name}: ${f.score === 3 ? 'Positive' : f.score === 2 ? 'Neutral' : 'Concerning'}`;
            factorsList.appendChild(li);
        });
    }

    saveDecision() {
        const result = this.calculateResult();
        const decision = {
            id: Date.now(),
            date: new Date().toISOString(),
            dilemma: this.currentDilemma,
            answers: { ...this.answers },
            recommendation: result.recommendation,
            percentage: result.percentage
        };
        
        let history = JSON.parse(localStorage.getItem('decidr-history') || '[]');
        history.unshift(decision);
        localStorage.setItem('decidr-history', JSON.stringify(history));
        
        alert('Decision saved! Check your History and Patterns tabs.');
        this.loadHistory();
    }

    loadHistory() {
        const history = JSON.parse(localStorage.getItem('decidr-history') || '[]');
        const container = document.getElementById('history-list');
        
        if (history.length === 0) {
            container.innerHTML = '<p style="color: var(--text-muted); text-align: center;">No decisions yet. Make your first one!</p>';
            return;
        }
        
        container.innerHTML = history.map(d => {
            const date = new Date(d.date).toLocaleDateString();
            const badgeClass = d.recommendation === 'DO IT' ? 'badge-do' : 
                              d.recommendation === 'WAIT' ? 'badge-wait' : 'badge-skip';
            return `
                <div class="history-item">
                    <div class="date">${date}</div>
                    <div class="dilemma">${d.dilemma.substring(0, 100)}${d.dilemma.length > 100 ? '...' : ''}</div>
                    <span class="verdict ${badgeClass}">${d.recommendation}</span>
                </div>
            `;
        }).join('');
        
        this.analyzePatterns(history);
    }

    analyzePatterns(history) {
        if (history.length < 3) {
            document.getElementById('pattern-style').textContent = 'Need more data (3+ decisions)';
            document.getElementById('pattern-risk').textContent = 'Need more data';
            document.getElementById('pattern-triggers').textContent = 'Need more data';
            document.getElementById('pattern-success').textContent = 'Need more data';
            return;
        }
        
        const doCount = history.filter(d => d.recommendation === 'DO IT').length;
        const waitCount = history.filter(d => d.recommendation === 'WAIT').length;
        const skipCount = history.filter(d => d.recommendation === 'SKIP').length;
        const total = history.length;
        
        // Decision style
        const doRate = (doCount / total) * 100;
        let style = '';
        if (doRate > 60) style = '⚡ Action-Taker - You lean toward "yes" quickly. Watch for overcommitment.';
        else if (doRate < 30) style = '🤔 Cautious Analyzer - You often hesitate. Trust your gut more.';
        else style = '⚖️ Balanced - You evaluate well. Keep trusting the process.';
        document.getElementById('pattern-style').textContent = style;
        
        // Risk tolerance
        const avgScore = history.reduce((sum, d) => sum + d.percentage, 0) / total;
        let risk = '';
        if (avgScore > 65) risk = '🎲 Risk-Prone - You favor high-reward moves. Good for growth, watch burn rate.';
        else if (avgScore < 45) risk = '🛡️ Risk-Averse - You play safe. Consider calculated risks for bigger wins.';
        else risk = '⚖️ Balanced Risk - Healthy approach to opportunity vs safety.';
        document.getElementById('pattern-risk').textContent = risk;
        
        // Triggers
        const gutScores = history.map(d => d.answers.gut);
        const avgGut = gutScores.reduce((a, b) => a + b, 0) / gutScores.length;
        let triggers = '';
        if (avgGut > 2.3) triggers = '🔥 You follow excitement - You choose what energizes you. Great for momentum.';
        else if (avgGut < 1.7) triggers = '🧠 You follow logic over passion - Good for stability, ensure you enjoy the work.';
        else triggers = '🎯 Balanced head and heart - You weigh both practical and emotional factors well.';
        document.getElementById('pattern-triggers').textContent = triggers;
        
        // Success rate (assumption: DO IT = attempt, track if user marks success later)
        document.getElementById('pattern-success').textContent = `${Math.round(doRate)}% of your decisions were "GO" recommendations`;
        
        // Insights
        const insights = [];
        if (doRate > 70) insights.push('You say "yes" a lot. Consider a "wait 24h" rule before committing.');
        if (avgScore < 40) insights.push('You tend to reject opportunities. Are you avoiding growth or protecting focus?');
        if (history.filter(d => d.answers.alignment === 1).length > total * 0.3) {
            insights.push('You often consider off-track ideas. Revisit your core goals and realign.');
        }
        if (insights.length === 0) insights.push('Your decision-making is balanced. Keep using Decidr for big choices!');
        
        document.getElementById('insights-list').innerHTML = insights.map(i => `<li>${i}</li>`).join('');
    }

    restart() {
        document.getElementById('result-container').classList.add('hidden');
        document.getElementById('questions-container').classList.add('hidden');
        document.getElementById('input-card').classList.remove('hidden');
        document.getElementById('dilemma-input').value = '';
        this.currentQuestion = 0;
        this.answers = {};
    }

    showSection(section) {
        // Update nav
        document.querySelectorAll('nav button').forEach(btn => btn.classList.remove('active'));
        document.getElementById(`nav-${section}`).classList.add('active');
        
        // Update sections
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById(`${section}-section`).classList.add('active');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new Decidr();
});
