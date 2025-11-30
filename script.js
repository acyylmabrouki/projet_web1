// Quiz questions spécifiques au code du projet
const quizQuestions = [
    {
        question: "Quelle classe Bootstrap est utilisée pour la navigation fixe en haut ?",
        options: ["fixed-nav", "sticky-top", "navbar-fixed", "fixed-header"],
        correct: 1,
        explanation: "La classe 'sticky-top' de Bootstrap permet à la navbar de rester fixe en haut lors du défilement."
    },
    {
        question: "Comment le formulaire de contact est-il validé ?",
        options: ["Validation HTML5 required", "Validation JavaScript custom", "Validation PHP côté serveur", "Aucune validation"],
        correct: 1,
        explanation: "Le formulaire utilise une validation JavaScript custom avec Bootstrap pour afficher les messages d'erreur."
    },
    {
        question: "Quelle technologie est utilisée pour les animations de scroll ?",
        options: ["jQuery Animate", "CSS Animations", "Intersection Observer API", "Aucune animation"],
        correct: 2,
        explanation: "Le portfolio utilise l'Intersection Observer API pour animer les éléments au scroll."
    },
    {
        question: "Comment sont gérés les liens actifs dans la navigation ?",
        options: ["Classe 'active' manuelle", "JavaScript dynamique", "Bootstrap auto", "CSS :active"],
        correct: 0,
        explanation: "La classe 'active' est ajoutée manuellement dans le HTML pour indiquer la page courante."
    }
];

// Initialize quiz with better debugging
function initializeQuiz() {
    console.log("🚀 Initializing quiz...");
    
    const quizContent = document.getElementById('quizContent');
    console.log("Quiz content element:", quizContent);
    
    if (!quizContent) {
        console.error("❌ CRITICAL: Element 'quizContent' not found!");
        showError("Element 'quizContent' not found in DOM");
        return;
    }
    
    // Clear and show loading
    quizContent.innerHTML = '<div class="text-light text-center">Chargement du quiz...</div>';
    
    try {
        let quizHTML = '';
        
        quizQuestions.forEach((q, index) => {
            console.log(`Processing question ${index + 1}: ${q.question}`);
            
            quizHTML += `
                <div class="question-block mb-4 p-4 rounded" style="background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1);">
                    <h5 class="question-text text-light mb-3">
                        <span class="badge bg-primary me-2">${index + 1}</span>
                        ${q.question}
                    </h5>
            `;
            
            q.options.forEach((option, optIndex) => {
                quizHTML += `
                    <div class="form-check mb-3">
                        <input class="form-check-input" type="radio" name="question${index}" id="q${index}opt${optIndex}" value="${optIndex}" required>
                        <label class="form-check-label text-light" for="q${index}opt${optIndex}">
                            ${option}
                        </label>
                    </div>
                `;
            });
            
            quizHTML += `</div>`;
        });
        
        quizContent.innerHTML = quizHTML;
        console.log("✅ Quiz initialized successfully with", quizQuestions.length, "questions");
        
    } catch (error) {
        console.error("❌ Error initializing quiz:", error);
        quizContent.innerHTML = '<div class="alert alert-danger">Erreur lors du chargement du quiz</div>';
    }
}

// Show error message
function showError(message) {
    const container = document.querySelector('.quiz-container');
    if (container) {
        container.innerHTML = `<div class="alert alert-danger">${message}</div>`;
    }
}

// Calculate score
function calculateScore(e) {
    e.preventDefault();
    console.log("📊 Calculating score...");
    
    let score = 0;
    const results = [];
    const totalQuestions = quizQuestions.length;
    const pointsPerQuestion = 100 / totalQuestions;

    quizQuestions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="question${index}"]:checked`);
        
        if (selected) {
            const userAnswer = parseInt(selected.value);
            const isCorrect = userAnswer === q.correct;
            if (isCorrect) score += pointsPerQuestion;
            
            results.push({
                question: q.question,
                userAnswer: q.options[userAnswer],
                correctAnswer: q.options[q.correct],
                isCorrect: isCorrect,
                explanation: q.explanation
            });
        } else {
            results.push({
                question: q.question,
                userAnswer: "Aucune réponse sélectionnée",
                correctAnswer: q.options[q.correct],
                isCorrect: false,
                explanation: q.explanation
            });
        }
    });

    // Display results
    const roundedScore = Math.round(score);
    document.getElementById('scoreDisplay').textContent = roundedScore;
    
    const reviewDiv = document.getElementById('answersReview');
    let reviewHTML = '';
    
    results.forEach((result, index) => {
        const bgClass = result.isCorrect ? 'bg-success' : 'bg-danger';
        const icon = result.isCorrect ? '✅' : '❌';
        
        reviewHTML += `
            <div class="mb-4 p-3 ${bgClass} bg-opacity-25 rounded">
                <h6 class="text-light mb-3">
                    ${icon} Question ${index + 1}: ${result.question}
                </h6>
                <p class="mb-2 text-light"><strong>Votre réponse:</strong> ${result.userAnswer}</p>
                <p class="mb-2 text-light"><strong>Réponse correcte:</strong> ${result.correctAnswer}</p>
                <p class="mb-0 text-light"><small><em>${result.explanation}</em></small></p>
            </div>
        `;
    });
    
    reviewDiv.innerHTML = reviewHTML;
    document.getElementById('quizResults').style.display = 'block';
    
    // Scroll to results
    document.getElementById('quizResults').scrollIntoView({ behavior: 'smooth' });
    
    console.log(`🎯 Final score: ${roundedScore}/100`);
}

// Reset quiz
function resetQuiz() {
    console.log("🔄 Resetting quiz...");
    document.getElementById('quizForm').reset();
    document.getElementById('quizResults').style.display = 'none';
    initializeQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Enhanced event listeners
document.addEventListener('DOMContentLoaded', function() {
    console.log("📄 DOM fully loaded");
    console.log("📍 Current page:", window.location.pathname);
    
    // Only initialize if we're on the quiz page
    if (window.location.pathname.includes('quiz.html') || document.getElementById('quizForm')) {
        console.log("🎯 Initializing quiz on quiz page");
        
        initializeQuiz();
        
        const quizForm = document.getElementById('quizForm');
        if (quizForm) {
            quizForm.addEventListener('submit', calculateScore);
            console.log("✅ Quiz form event listener attached");
        } else {
            console.error("❌ Quiz form not found!");
        }
    } else {
        console.log("ℹ️ Not on quiz page, skipping quiz initialization");
    }
});

// Fallback initialization
window.addEventListener('load', function() {
    console.log("🖼️ Window fully loaded");
    if (document.getElementById('quizForm') && document.getElementById('quizContent').children.length === 0) {
        console.log("🔄 Fallback initialization");
        initializeQuiz();
    }
});