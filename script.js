// Quiz Data
const quizQuestions = [
    // Multiple Choice Questions
    {
        type: 'multiple-choice',
        question: 'You receive an email saying "Your account will be closed in 24 hours! Click here to verify!" What should you do?',
        options: [
            'Click the link immediately',
            'Ignore it and delete the email',
            'Reply to the email asking for more information',
            'Forward it to all your friends'
        ],
        correct: 1,
        explanation: 'Correct! Urgent language and suspicious links are red flags. Legitimate companies don\'t threaten account closure via email.'
    },
    {
        type: 'multiple-choice',
        question: 'An email from "PayPal" asks you to verify your account by clicking a link. The sender address is "paypal-security@paypalsecure.com". Is this legitimate?',
        options: [
            'Yes, it\'s from PayPal',
            'No, PayPal uses @paypal.com',
            'Maybe, check the link first',
            'Yes, the name says PayPal'
        ],
        correct: 1,
        explanation: 'Correct! Legitimate PayPal emails come from @paypal.com. The domain "paypalsecure.com" is a red flag.'
    },
    {
        type: 'multiple-choice',
        question: 'You get an email with poor spelling and grammar. What should you think?',
        options: [
            'It\'s probably legitimate, they\'re just busy',
            'It\'s definitely a scam',
            'Spelling doesn\'t matter',
            'It could be legitimate'
        ],
        correct: 1,
        explanation: 'Correct! Professional companies have good grammar. Poor spelling is a major red flag for phishing.'
    },
    {
        type: 'multiple-choice',
        question: 'A bank email asks you to "click here and enter your password to verify your account." What should you do?',
        options: [
            'Click and enter your password',
            'Call the bank using the number from their official website',
            'Reply to the email',
            'Forward it to the bank'
        ],
        correct: 1,
        explanation: 'Correct! Legitimate banks NEVER ask for passwords via email. Always contact them through official channels.'
    },
    {
        type: 'multiple-choice',
        question: 'You receive an email saying "You\'ve won $1,000,000! Click here to claim!" What is this?',
        options: [
            'A legitimate prize',
            'A phishing scam',
            'Maybe real, check it out',
            'A marketing email'
        ],
        correct: 1,
        explanation: 'Correct! If it sounds too good to be true, it probably is. This is a classic phishing tactic.'
    },
    
    // True/False Questions
    {
        type: 'true-false',
        question: 'Legitimate companies will sometimes ask for your password via email for security purposes.',
        options: ['True', 'False'],
        correct: 1,
        explanation: 'False! Legitimate companies NEVER ask for passwords via email. This is always a scam.'
    },
    {
        type: 'true-false',
        question: 'Hovering over a link before clicking shows you the real destination URL.',
        options: ['True', 'False'],
        correct: 0,
        explanation: 'True! Always hover over links to see where they really go. If it looks suspicious, don\'t click!'
    },
    {
        type: 'true-false',
        question: 'Urgent language like "Act now!" or "Limited time!" is a sign of a legitimate email.',
        options: ['True', 'False'],
        correct: 1,
        explanation: 'False! Urgent language is a common phishing tactic to make you act without thinking.'
    },
    {
        type: 'true-false',
        question: 'You should always trust emails that look professional and have company logos.',
        options: ['True', 'False'],
        correct: 1,
        explanation: 'False! Scammers can easily copy logos and make emails look professional. Always verify the sender.'
    },
    {
        type: 'true-false',
        question: 'If you\'re unsure about an email, it\'s better to be safe and ignore it.',
        options: ['True', 'False'],
        correct: 0,
        explanation: 'True! When in doubt, don\'t click. Contact the company through their official website if needed.'
    },
    
    // Email Analysis Questions
    {
        type: 'email-analysis',
        question: 'Analyze this email: From: "security@amazon-verify.com", Subject: "URGENT: Verify Your Account Now!", Body: "Click here immediately or your account will be closed!"',
        options: [
            'Legitimate - Amazon needs verification',
            'Suspicious - Check the sender domain',
            'Legitimate - Urgent emails are normal',
            'Maybe legitimate - Click to check'
        ],
        correct: 1,
        explanation: 'Correct! The domain "amazon-verify.com" is NOT Amazon\'s real domain. Real Amazon emails come from @amazon.com'
    },
    {
        type: 'email-analysis',
        question: 'Analyze this email: From: "noreply@yourbank.com", Subject: "Security Alert: New Login", Body: "We noticed a new login. If this wasn\'t you, log in at yourbank.com (not via this email) to change your password."',
        options: [
            'Suspicious - Has a link',
            'Legitimate - No urgent language, no password request',
            'Suspicious - Mentions security',
            'Maybe - Need to check more'
        ],
        correct: 1,
        explanation: 'Correct! This looks legitimate - no urgent language, no password request, tells you to go to the official website.'
    },
    {
        type: 'email-analysis',
        question: 'Analyze this email: From: "hr@google-job.com", Subject: "You Got the Job!", Body: "Congratulations! Send us your SSN and bank details to start. Salary: $50,000/week!"',
        options: [
            'Legitimate job offer',
            'Suspicious - Too good to be true',
            'Maybe - Google does hire people',
            'Legitimate - They need your info'
        ],
        correct: 1,
        explanation: 'Correct! Real job offers don\'t ask for SSN via email, and the salary is unrealistic. Also, "google-job.com" is not Google\'s domain.'
    },
    {
        type: 'email-analysis',
        question: 'Analyze this email: From: "support@microsoft-security.com", Subject: "Your Computer Has a Virus!", Body: "Download our security software now at microsoft-security.com/download.exe"',
        options: [
            'Legitimate - Microsoft security',
            'Suspicious - Microsoft uses @microsoft.com',
            'Legitimate - They care about security',
            'Maybe - Check the website'
        ],
        correct: 1,
        explanation: 'Correct! Microsoft\'s real domain is @microsoft.com. Also, legitimate companies don\'t send .exe files via email.'
    },
    {
        type: 'email-analysis',
        question: 'Analyze this email: From: "noreply@netflix.com", Subject: "Payment Issue", Body: "We couldn\'t process your payment. Please update your payment method at netflix.com/account."',
        options: [
            'Suspicious - Has a link',
            'Legitimate - Uses official domain, no urgent language',
            'Suspicious - Payment issues are scams',
            'Maybe - Need to verify'
        ],
        correct: 1,
        explanation: 'Correct! This looks legitimate - uses the real @netflix.com domain, no urgent threats, directs to official website.'
    },
    
    // Drag and Drop Questions
    {
        type: 'drag-drop',
        question: 'Match each red flag with its corresponding example. Drag the red flags on the left to match with the examples on the right.',
        dragItems: [
            { id: 'urgent', text: 'Urgent Language' },
            { id: 'spelling', text: 'Spelling Errors' },
            { id: 'suspicious-link', text: 'Suspicious Link' },
            { id: 'password-request', text: 'Password Request' }
        ],
        dropZones: [
            { id: 'zone1', text: '"Click here immediately or your account will be closed!"', correct: 'urgent' },
            { id: 'zone2', text: '"Pleas verifiy you acount now"', correct: 'spelling' },
            { id: 'zone3', text: 'Link shows "PayPal" but URL is "paypal-secure.com"', correct: 'suspicious-link' },
            { id: 'zone4', text: '"Enter your password to verify your identity"', correct: 'password-request' }
        ],
        explanation: 'Great job! You matched all the red flags correctly. These are common signs of phishing emails.'
    },
    {
        type: 'drag-drop',
        question: 'Match the email characteristics with whether they indicate a REAL or FAKE email.',
        dragItems: [
            { id: 'real1', text: 'Uses official domain (@company.com)' },
            { id: 'real2', text: 'No urgent threats' },
            { id: 'fake1', text: 'Asks for password via email' },
            { id: 'fake2', text: 'Suspicious domain (company-verify.com)' }
        ],
        dropZones: [
            { id: 'real-zone1', text: 'REAL Email Sign', correct: 'real1' },
            { id: 'real-zone2', text: 'REAL Email Sign', correct: 'real2' },
            { id: 'fake-zone1', text: 'FAKE Email Sign', correct: 'fake1' },
            { id: 'fake-zone2', text: 'FAKE Email Sign', correct: 'fake2' }
        ],
        explanation: 'Perfect! You understand the difference between real and fake email characteristics.'
    }
];

// Game State
let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;
let userAnswers = [];
let badgesEarned = [];

// Badges Configuration
const badges = [
    { id: 'first-correct', name: 'First Step', icon: 'fa-star', description: 'Answer your first question correctly', earned: false },
    { id: 'halfway', name: 'Halfway Hero', icon: 'fa-trophy', description: 'Complete half the quiz', earned: false },
    { id: 'perfect', name: 'Perfect Score', icon: 'fa-crown', description: 'Get 100% on the quiz', earned: false },
    { id: 'detective', name: 'Cyber Detective', icon: 'fa-search', description: 'Identify all phishing emails correctly', earned: false },
    { id: 'expert', name: 'Phishing Expert', icon: 'fa-shield-alt', description: 'Score 80% or higher', earned: false }
];

// Initialize Quiz
function initQuiz() {
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    incorrectAnswers = 0;
    userAnswers = [];
    badgesEarned = [];
    
    // Reset badges
    badges.forEach(badge => badge.earned = false);
    
    // Hide results, show quiz
    document.getElementById('results').style.display = 'none';
    document.getElementById('quiz').style.display = 'block';
    document.getElementById('results-link').style.display = 'none';
    
    // Load first question
    loadQuestion();
    updateProgress();
    updateScore();
    displayBadges();
}

// Load Question
function loadQuestion() {
    if (currentQuestion >= quizQuestions.length) {
        showResults();
        return;
    }
    
    const question = quizQuestions[currentQuestion];
    const container = document.getElementById('quiz-container');
    
    let questionHTML = `
        <div class="question-card">
            <div class="question-header">
                <span class="question-number">Question ${currentQuestion + 1} of ${quizQuestions.length}</span>
                <span class="question-type">${getQuestionTypeLabel(question.type)}</span>
            </div>
            <div class="question-text">${question.question}</div>
            <div class="options-container" id="options-container">
    `;
    
    if (question.type === 'multiple-choice' || question.type === 'true-false' || question.type === 'email-analysis') {
        question.options.forEach((option, index) => {
            questionHTML += `
                <button class="option-btn" onclick="selectOption(${index})" id="option-${index}">
                    ${String.fromCharCode(65 + index)}. ${option}
                </button>
            `;
        });
    } else if (question.type === 'drag-drop') {
        questionHTML += `
            <div class="drag-drop-container">
                <div class="drag-items">
                    <h5 class="mb-3"><i class="fas fa-hand-paper"></i> Drag Items</h5>
                    <div id="drag-items-container">
        `;
        question.dragItems.forEach((item, index) => {
            questionHTML += `
                <div class="drag-item" draggable="true" data-item-id="${item.id}" id="drag-${item.id}" ondragstart="handleDragStart(event)">
                    <i class="fas fa-grip-vertical me-2"></i>${item.text}
                </div>
            `;
        });
        questionHTML += `
                    </div>
                </div>
                <div class="drop-zones">
                    <h5 class="mb-3"><i class="fas fa-bullseye"></i> Drop Zones</h5>
        `;
        question.dropZones.forEach((zone, index) => {
            questionHTML += `
                <div class="drop-zone" data-zone-id="${zone.id}" data-correct="${zone.correct}" 
                     ondrop="handleDrop(event)" ondragover="handleDragOver(event)" ondragleave="handleDragLeave(event)">
                    <div class="drop-zone-label">${zone.text}</div>
                    <div class="drop-zone-item" id="drop-${zone.id}"></div>
                </div>
            `;
        });
        questionHTML += `
                </div>
            </div>
            <button class="btn btn-primary mt-3" onclick="checkDragDrop()">
                <i class="fas fa-check"></i> Check Answers
            </button>
        `;
    }
    
    questionHTML += `
            </div>
            <div id="feedback-container"></div>
            <button class="btn btn-primary next-btn" id="next-btn" onclick="nextQuestion()" style="display: none;">
                Next Question <i class="fas fa-arrow-right"></i>
            </button>
        </div>
    `;
    
    container.innerHTML = questionHTML;
    updateProgress();
}

// Get Question Type Label
function getQuestionTypeLabel(type) {
    const labels = {
        'multiple-choice': 'Multiple Choice',
        'true-false': 'True/False',
        'email-analysis': 'Email Analysis',
        'drag-drop': 'Drag & Drop'
    };
    return labels[type] || type;
}

// Select Option
function selectOption(optionIndex) {
    const question = quizQuestions[currentQuestion];
    const buttons = document.querySelectorAll('.option-btn');
    const feedbackContainer = document.getElementById('feedback-container');
    const nextBtn = document.getElementById('next-btn');
    
    // Disable all buttons
    buttons.forEach(btn => {
        btn.disabled = true;
        btn.style.cursor = 'not-allowed';
    });
    
    // Mark selected option
    buttons[optionIndex].classList.add('selected');
    
    // Check answer
    const isCorrect = optionIndex === question.correct;
    
    if (isCorrect) {
        buttons[optionIndex].classList.add('correct');
        score += 10;
        correctAnswers++;
        showFeedback(true, question.explanation);
        checkBadges();
    } else {
        buttons[optionIndex].classList.add('incorrect');
        buttons[question.correct].classList.add('correct');
        incorrectAnswers++;
        showFeedback(false, question.explanation);
    }
    
    // Store answer
    userAnswers.push({
        question: currentQuestion,
        selected: optionIndex,
        correct: question.correct,
        isCorrect: isCorrect
    });
    
    // Show next button
    nextBtn.style.display = 'block';
    updateScore();
    updateProgress();
}

// Show Feedback
function showFeedback(isCorrect, explanation) {
    const feedbackContainer = document.getElementById('feedback-container');
    const icon = isCorrect ? 'fa-check-circle' : 'fa-times-circle';
    const className = isCorrect ? 'correct' : 'incorrect';
    const title = isCorrect ? 'Correct!' : 'Incorrect!';
    
    feedbackContainer.innerHTML = `
        <div class="feedback-message ${className}">
            <i class="fas ${icon} me-2"></i>
            <strong>${title}</strong>
            <p class="mb-0 mt-2">${explanation}</p>
        </div>
    `;
}

// Next Question
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion >= quizQuestions.length) {
        showResults();
    } else {
        loadQuestion();
    }
}

// Update Progress
function updateProgress() {
    const progress = ((currentQuestion) / quizQuestions.length) * 100;
    const progressBar = document.getElementById('quiz-progress');
    const progressText = document.getElementById('progress-text');
    
    progressBar.style.width = progress + '%';
    progressText.textContent = `Question ${currentQuestion} of ${quizQuestions.length}`;
    
    // Check halfway badge
    if (currentQuestion === Math.floor(quizQuestions.length / 2)) {
        earnBadge('halfway');
    }
}

// Update Score
function updateScore() {
    document.getElementById('correct-score').textContent = correctAnswers;
    document.getElementById('incorrect-score').textContent = incorrectAnswers;
    document.getElementById('total-score').textContent = score;
}

// Check Badges
function checkBadges() {
    // First correct answer
    if (correctAnswers === 1 && !badges.find(b => b.id === 'first-correct')?.earned) {
        earnBadge('first-correct');
    }
    
    // Check for perfect score potential
    if (incorrectAnswers === 0 && currentQuestion === quizQuestions.length - 1) {
        earnBadge('perfect');
    }
    
    // Check for expert score
    const percentage = (correctAnswers / (correctAnswers + incorrectAnswers)) * 100;
    if (percentage >= 80 && !badges.find(b => b.id === 'expert')?.earned) {
        earnBadge('expert');
    }
}

// Earn Badge
function earnBadge(badgeId) {
    const badge = badges.find(b => b.id === badgeId);
    if (badge && !badge.earned) {
        badge.earned = true;
        badgesEarned.push(badge);
        displayBadges();
        showBadgeNotification(badge);
    }
}

// Show Badge Notification
function showBadgeNotification(badge) {
    // Create toast notification
    const toast = document.createElement('div');
    toast.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 end-0 m-3';
    toast.style.zIndex = '9999';
    toast.innerHTML = `
        <i class="fas ${badge.icon} fa-2x me-2"></i>
        <strong>Badge Earned!</strong> ${badge.name}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 5000);
}

// Display Badges
function displayBadges() {
    const container = document.getElementById('badges-container');
    container.innerHTML = badges.map(badge => `
        <div class="col-md-4 col-sm-6 mb-3">
            <div class="badge-card ${badge.earned ? 'earned' : ''}">
                <i class="fas ${badge.icon} badge-icon"></i>
                <h5>${badge.name}</h5>
                <p class="small">${badge.description}</p>
                ${badge.earned ? '<span class="badge bg-success">Earned!</span>' : '<span class="badge bg-secondary">Locked</span>'}
            </div>
        </div>
    `).join('');
}

// Generate Detailed Feedback
function generateDetailedFeedback() {
    const feedbackContainer = document.getElementById('feedback-details');
    let feedbackHTML = '<div class="row">';
    
    // Group by question type
    const byType = {
        'multiple-choice': [],
        'true-false': [],
        'email-analysis': [],
        'drag-drop': []
    };
    
    userAnswers.forEach((answer, index) => {
        const question = quizQuestions[answer.question];
        byType[question.type].push({ answer, question, index });
    });
    
    // Display feedback by type
    Object.keys(byType).forEach(type => {
        if (byType[type].length > 0) {
            const typeLabel = type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
            feedbackHTML += `
                <div class="col-md-6 mb-4">
                    <div class="feedback-type-card p-3 border rounded">
                        <h5><i class="fas fa-${getTypeIcon(type)}"></i> ${typeLabel}</h5>
            `;
            
            byType[type].forEach(({ answer, question, index }) => {
                const isCorrect = answer.isCorrect;
                feedbackHTML += `
                    <div class="feedback-item ${isCorrect ? 'correct' : 'incorrect'} p-2 mb-2 rounded">
                        <div class="d-flex justify-content-between align-items-center">
                            <span><strong>Q${index + 1}:</strong> ${isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
                            <span class="badge bg-${isCorrect ? 'success' : 'danger'}">${isCorrect ? 'Right' : 'Wrong'}</span>
                        </div>
                    </div>
                `;
            });
            
            feedbackHTML += `</div></div>`;
        }
    });
    
    feedbackHTML += '</div>';
    feedbackContainer.innerHTML = feedbackHTML;
}

function getTypeIcon(type) {
    const icons = {
        'multiple-choice': 'list-ul',
        'true-false': 'check-square',
        'email-analysis': 'envelope',
        'drag-drop': 'hand-paper'
    };
    return icons[type] || 'question';
}

// Show Results
function showResults() {
    const percentage = Math.round((correctAnswers / quizQuestions.length) * 100);
    const resultsSection = document.getElementById('results');
    const quizSection = document.getElementById('quiz');
    
    // Hide quiz, show results
    quizSection.style.display = 'none';
    resultsSection.style.display = 'block';
    document.getElementById('results-link').style.display = 'block';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Update results display
    document.getElementById('final-score-display').textContent = percentage + '%';
    document.getElementById('final-correct').textContent = correctAnswers;
    document.getElementById('final-incorrect').textContent = incorrectAnswers;
    document.getElementById('total-questions').textContent = quizQuestions.length;
    
    // Update progress bars
    const correctPercentage = (correctAnswers / quizQuestions.length) * 100;
    const incorrectPercentage = (incorrectAnswers / quizQuestions.length) * 100;
    document.getElementById('correct-bar').style.width = correctPercentage + '%';
    document.getElementById('incorrect-bar').style.width = incorrectPercentage + '%';
    
    // Generate detailed feedback
    generateDetailedFeedback();
    
    // Set results message
    let message = '';
    let icon = 'fa-trophy';
    
    if (percentage === 100) {
        message = '🎉 Perfect Score! You\'re a Phishing Expert! 🎉';
        icon = 'fa-crown';
        earnBadge('perfect');
    } else if (percentage >= 80) {
        message = 'Excellent! You\'re a Cyber Detective! 🕵️';
        icon = 'fa-shield-alt';
        earnBadge('expert');
    } else if (percentage >= 60) {
        message = 'Good job! Keep learning to stay safe! 👍';
        icon = 'fa-thumbs-up';
    } else {
        message = 'Keep practicing! Review the learning section. 📚';
        icon = 'fa-book';
    }
    
    document.getElementById('results-title').textContent = message;
    document.getElementById('results-icon').innerHTML = `<i class="fas ${icon} fa-5x text-warning"></i>`;
    document.getElementById('results-message').textContent = `You got ${correctAnswers} out of ${quizQuestions.length} questions correct!`;
    
    // Final badge check
    checkBadges();
    displayBadges();
}

// Restart Quiz
function restartQuiz() {
    initQuiz();
    document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
}

// Highlight Red Flags
function highlightFlags(button, exampleNum) {
    const emailBody = button.closest('.email-body');
    const flags = emailBody.querySelectorAll('.highlight-flag');
    
    if (flags.length > 0) {
        flags.forEach(flag => flag.remove());
        button.innerHTML = '<i class="fas fa-search"></i> Show Red Flags';
        return;
    }
    
    // Add highlights based on example
    const content = emailBody.querySelector('.email-content');
    const text = content.innerHTML;
    
    let highlightedText = text;
    
    if (exampleNum === 1) {
        highlightedText = highlightedText.replace(/URGENT/gi, '<span class="highlight-flag">URGENT</span>');
        highlightedText = highlightedText.replace(/immediately/gi, '<span class="highlight-flag">immediately</span>');
        highlightedText = highlightedText.replace(/will be closed/gi, '<span class="highlight-flag">will be closed</span>');
        highlightedText = highlightedText.replace(/bank-verify-now\.com/gi, '<span class="highlight-flag">bank-verify-now.com</span>');
    } else if (exampleNum === 2) {
        highlightedText = highlightedText.replace(/immediately/gi, '<span class="highlight-flag">immediately</span>');
        highlightedText = highlightedText.replace(/Social Security Number/gi, '<span class="highlight-flag">Social Security Number</span>');
        highlightedText = highlightedText.replace(/\$10,000\/week/gi, '<span class="highlight-flag">$10,000/week</span>');
        highlightedText = highlightedText.replace(/google-job-offers\.com/gi, '<span class="highlight-flag">google-job-offers.com</span>');
    } else if (exampleNum === 3) {
        highlightedText = highlightedText.replace(/\$1,000,000/gi, '<span class="highlight-flag">$1,000,000</span>');
        highlightedText = highlightedText.replace(/within 2 hours/gi, '<span class="highlight-flag">within 2 hours</span>');
        highlightedText = highlightedText.replace(/claim-prize-now\.com/gi, '<span class="highlight-flag">claim-prize-now.com</span>');
    }
    
    content.innerHTML = highlightedText;
    button.innerHTML = '<i class="fas fa-times"></i> Hide Red Flags';
}

// Drag and Drop Functions
let draggedElement = null;
let dragDropAnswers = {};

function handleDragStart(e) {
    draggedElement = e.target;
    e.target.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    e.currentTarget.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.currentTarget.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    if (draggedElement) {
        const dropZone = e.currentTarget;
        const dropZoneItem = dropZone.querySelector('.drop-zone-item');
        const itemId = draggedElement.getAttribute('data-item-id');
        const zoneId = dropZone.getAttribute('data-zone-id');
        
        // Remove item from previous location if it exists
        const existingItem = document.querySelector(`[data-dropped-id="${itemId}"]`);
        if (existingItem) {
            existingItem.remove();
        }
        
        // Add item to new drop zone
        const clonedItem = draggedElement.cloneNode(true);
        clonedItem.setAttribute('data-dropped-id', itemId);
        clonedItem.classList.remove('dragging');
        clonedItem.draggable = false;
        clonedItem.style.cursor = 'default';
        dropZoneItem.innerHTML = '';
        dropZoneItem.appendChild(clonedItem);
        
        // Store answer
        dragDropAnswers[zoneId] = itemId;
        
        // Remove from drag items if it was there
        draggedElement.style.opacity = '0.5';
        draggedElement.style.pointerEvents = 'none';
    }
    
    draggedElement = null;
}

function checkDragDrop() {
    const question = quizQuestions[currentQuestion];
    let allCorrect = true;
    let correctCount = 0;
    
    question.dropZones.forEach(zone => {
        const userAnswer = dragDropAnswers[zone.id];
        const dropZone = document.querySelector(`[data-zone-id="${zone.id}"]`);
        const dropZoneItem = dropZone.querySelector('.drop-zone-item');
        
        if (userAnswer === zone.correct) {
            dropZone.classList.add('correct-match');
            dropZoneItem.style.background = '#d4edda';
            dropZoneItem.style.borderColor = 'var(--secondary-color)';
            correctCount++;
        } else {
            dropZone.classList.add('incorrect-match');
            dropZoneItem.style.background = '#f8d7da';
            dropZoneItem.style.borderColor = 'var(--primary-color)';
            allCorrect = false;
        }
    });
    
    // Disable all drag and drop
    document.querySelectorAll('.drag-item').forEach(item => {
        item.draggable = false;
        item.style.pointerEvents = 'none';
    });
    
    document.querySelectorAll('.drop-zone').forEach(zone => {
        zone.ondrop = null;
        zone.ondragover = null;
    });
    
    // Show feedback
    const feedbackContainer = document.getElementById('feedback-container');
    const isCorrect = allCorrect;
    
    if (isCorrect) {
        score += 10;
        correctAnswers++;
        showFeedback(true, question.explanation);
    } else {
        incorrectAnswers++;
        showFeedback(false, `You got ${correctCount} out of ${question.dropZones.length} matches correct. ${question.explanation}`);
    }
    
    // Store answer
    userAnswers.push({
        question: currentQuestion,
        selected: dragDropAnswers,
        correct: question.dropZones.map(z => z.correct),
        isCorrect: isCorrect
    });
    
    // Show next button
    document.getElementById('next-btn').style.display = 'block';
    updateScore();
    updateProgress();
    checkBadges();
    
    // Reset for next question
    dragDropAnswers = {};
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initQuiz();
    displayBadges();
});
