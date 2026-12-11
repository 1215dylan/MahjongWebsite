// Practice page only. All state is local to this round; no backend or storage.
(() => {
    'use strict';
    const topics = {
        tiles: { title: 'Tile Quiz', lesson: 'tiles.html' },
        rules: { title: 'Rules Quiz', lesson: 'rules.html' },
        hands: { title: 'Winning Hands Quiz', lesson: 'winninghands.html' }
    };
    const topic = new URLSearchParams(window.location.search).get('topic');
    if (!Object.hasOwn(topics, topic)) return;

    const get = id => document.getElementById(id);
    const picker = get('practice-topics');
    const round = get('practice-round');
    const result = get('practice-result');
    const heading = get('quiz-heading');
    const questionHeading = get('quiz-question');
    const progress = get('quiz-progress');
    const progressText = get('quiz-progress-text');
    const scoreText = get('quiz-score');
    const illustration = get('quiz-illustration');
    const options = get('quiz-options');
    const feedback = get('quiz-feedback');
    const next = get('quiz-next');
    const retry = get('quiz-retry');
    const count = 8;
    let questions = [], index = 0, score = 0, answered = false;

    function shuffled(items) {
        const copy = [...items];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function updateProgress() {
        progress.max = questions.length;
        progress.value = index + Number(answered);
        progressText.textContent = `Question ${index + 1} of ${questions.length} · ${progress.value} answered`;
        scoreText.textContent = `Score: ${score} / ${questions.length}`;
    }

    function showQuestion() {
        answered = false;
        const question = questions[index];
        questionHeading.textContent = question.prompt;
        illustration.replaceChildren();
        for (const tile of question.images || []) {
            const image = document.createElement('img');
            image.src = '../images/' + tile.file;
            image.alt = tile.alt;
            illustration.append(image);
        }
        illustration.hidden = !illustration.childElementCount;
        options.replaceChildren();
        feedback.textContent = '';
        feedback.className = 'quiz-feedback';
        next.hidden = true;
        next.textContent = index === questions.length - 1 ? 'View results' : 'Next question';
        for (const label of shuffled(question.options)) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'quiz-option';
            button.textContent = label;
            button.addEventListener('click', () => answer(label, button));
            options.append(button);
        }
        updateProgress();
        questionHeading.focus();
    }

    function answer(label, selected) {
        if (answered) return;
        answered = true;
        const question = questions[index];
        const correct = label === question.answer;
        if (correct) score++;
        for (const button of options.children) {
            const isCorrect = button.textContent === question.answer;
            button.disabled = true;
            if (isCorrect) {
                button.classList.add('quiz-correct');
                button.append(' — correct answer');
            } else if (button === selected) {
                button.classList.add('quiz-incorrect');
                button.append(' — your answer');
            }
        }
        feedback.textContent = (correct ? 'Correct! ' : `Not quite. Correct answer: ${question.answer}. `) + question.explanation;
        feedback.classList.add(correct ? 'quiz-correct' : 'quiz-incorrect');
        updateProgress();
        next.hidden = false;
        feedback.focus();
    }

    function start() {
        const pool = MAHJONG_QUIZ_BANK[topic];
        // Every tile round includes both recognition and combination practice.
        questions = topic === 'tiles'
            ? shuffled([...shuffled(pool.filter(q => q.kind === 'recognition')).slice(0, 6),
                        ...shuffled(pool.filter(q => q.kind === 'combination')).slice(0, 2)])
            : shuffled(pool).slice(0, count);
        index = score = 0;
        picker.hidden = true;
        result.hidden = true;
        round.hidden = false;
        heading.textContent = topics[topic].title;
        showQuestion();
    }

    next.addEventListener('click', () => {
        if (!answered || round.hidden) return;
        if (index + 1 < questions.length) {
            index++;
            showQuestion();
            return;
        }
        round.hidden = true;
        result.hidden = false;
        get('quiz-final-score').textContent = `${score} / ${questions.length}`;
        get('quiz-result-summary').textContent = score === questions.length
            ? 'Every answer was correct. Great work!' : 'Review the lesson or try a new round to keep practicing.';
        get('quiz-review').href = topics[topic].lesson;
        get('result-heading').focus();
    });
    retry.addEventListener('click', start);
    start();
})();
