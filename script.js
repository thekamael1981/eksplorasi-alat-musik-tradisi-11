// Script for Traditional Musical Instruments Educational App

class EducationalApp {
    constructor() {
        this.currentQuestionIndex = 0;
        this.quizScore = 0;
        this.quizAnswered = [];
        this.init();
    }

    init() {
        this.setupNavigation();
        this.loadContent();
        this.setupQuiz();
        this.setupReflection();
        this.loadSavedReflection();
    }

    // Setup section navigation
    setupNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        const sections = document.querySelectorAll('.content-section');

        navButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetSection = button.getAttribute('data-section');
                
                // Remove active class from all buttons and sections
                navButtons.forEach(btn => btn.classList.remove('active'));
                sections.forEach(section => section.classList.remove('active'));
                
                // Add active class to clicked button and corresponding section
                button.classList.add('active');
                document.getElementById(targetSection).classList.add('active');
            });
        });
    }

    // Load discussion questions and instrument classification
    loadContent() {
        this.loadDiscussionQuestions();
        this.loadInstrumentClassification();
    }

    // Load discussion questions from data.js
    loadDiscussionQuestions() {
        const questionsContainer = document.getElementById('discussion-questions');
        const questions = educationalData.discussionQuestions;

        const questionsHTML = questions.map((question, index) => `
            <div class="discussion-item">
                <span class="question-number">${index + 1}.</span>
                <p class="question-text">${question}</p>
            </div>
        `).join('');

        questionsContainer.innerHTML = questionsHTML;
    }

    // Load instrument classification from data.js
    loadInstrumentClassification() {
        const classificationContainer = document.getElementById('instrument-classification');
        const classification = educationalData.instrumentClassification;

        let classificationHTML = '';

        Object.keys(classification).forEach(type => {
            const category = classification[type];
            
            classificationHTML += `
                <div class="classification-category">
                    <h4>${category.title}</h4>
                    <p class="category-description">${category.description}</p>
                    <div class="instruments-grid">
                        ${category.examples.map(instrument => `
                            <div class="instrument-card">
                                <h5>${instrument.name}</h5>
                                <p class="instrument-region"><strong>Daerah:</strong> ${instrument.region}</p>
                                <p class="instrument-description">${instrument.description}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        });

        classificationContainer.innerHTML = classificationHTML;
    }

    // Setup quiz functionality
    setupQuiz() {
        this.loadQuizQuestions();
        this.setupQuizControls();
    }

    // Load quiz questions
    loadQuizQuestions() {
        const quizContainer = document.getElementById('quiz-questions');
        const questions = educationalData.quizQuestions;

        let quizHTML = '';

        questions.forEach((question, index) => {
            quizHTML += `
                <div class="quiz-question" data-question="${index}">
                    <h4>Pertanyaan ${index + 1}</h4>
                    <p class="question-text">${question.question}</p>
                    <div class="options">
                        ${question.options.map((option, optionIndex) => `
                            <label class="option">
                                <input type="radio" name="question-${index}" value="${optionIndex}">
                                <span class="option-text">${option}</span>
                                <span class="option-feedback"></span>
                            </label>
                        `).join('')}
                    </div>
                    <div class="question-explanation" style="display: none;"></div>
                </div>
            `;
        });

        quizContainer.innerHTML = quizHTML;

        // Add event listeners for quiz answers
        this.setupQuizAnswers();
    }

    // Setup quiz answer functionality
    setupQuizAnswers() {
        const quizInputs = document.querySelectorAll('#quiz-questions input[type="radio"]');
        
        quizInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                this.handleQuizAnswer(e.target);
            });
        });
    }

    // Handle quiz answer selection
    handleQuizAnswer(input) {
        const questionIndex = parseInt(input.name.split('-')[1]);
        const selectedAnswer = parseInt(input.value);
        const question = educationalData.quizQuestions[questionIndex];
        const questionElement = input.closest('.quiz-question');
        const options = questionElement.querySelectorAll('.option');
        const explanationElement = questionElement.querySelector('.question-explanation');

        // Disable all options for this question
        const allInputs = questionElement.querySelectorAll('input[type="radio"]');
        allInputs.forEach(inp => inp.disabled = true);

        // Show feedback for each option
        options.forEach((option, index) => {
            const feedback = option.querySelector('.option-feedback');
            
            if (index === question.correct) {
                option.classList.add('correct');
                feedback.textContent = ' ✓ Benar';
                feedback.className = 'option-feedback correct';
            } else if (index === selectedAnswer && index !== question.correct) {
                option.classList.add('incorrect');
                feedback.textContent = ' ✗ Salah';
                feedback.className = 'option-feedback incorrect';
            }
        });

        // Show explanation
        explanationElement.innerHTML = `<strong>Penjelasan:</strong> ${question.explanation}`;
        explanationElement.style.display = 'block';

        // Update score if not already answered
        if (!this.quizAnswered[questionIndex]) {
            this.quizAnswered[questionIndex] = true;
            if (selectedAnswer === question.correct) {
                this.quizScore++;
            }
            this.updateQuizScore();
        }
    }

    // Setup quiz controls
    setupQuizControls() {
        const resetButton = document.getElementById('reset-quiz');
        resetButton.addEventListener('click', () => {
            this.resetQuiz();
        });
    }

    // Reset quiz to initial state
    resetQuiz() {
        this.quizScore = 0;
        this.quizAnswered = [];
        
        // Reset all quiz elements
        const quizQuestions = document.querySelectorAll('.quiz-question');
        quizQuestions.forEach(question => {
            const inputs = question.querySelectorAll('input[type="radio"]');
            const options = question.querySelectorAll('.option');
            const explanation = question.querySelector('.question-explanation');
            
            // Re-enable inputs and clear selections
            inputs.forEach(input => {
                input.disabled = false;
                input.checked = false;
            });
            
            // Remove feedback classes and text
            options.forEach(option => {
                option.classList.remove('correct', 'incorrect');
                const feedback = option.querySelector('.option-feedback');
                feedback.textContent = '';
                feedback.className = 'option-feedback';
            });
            
            // Hide explanation
            explanation.style.display = 'none';
        });

        this.updateQuizScore();
    }

    // Update quiz score display
    updateQuizScore() {
        const scoreElement = document.getElementById('quiz-score');
        const totalQuestions = educationalData.quizQuestions.length;
        const answeredQuestions = this.quizAnswered.filter(answered => answered).length;
        
        if (answeredQuestions === 0) {
            scoreElement.textContent = '';
        } else if (answeredQuestions === totalQuestions) {
            const percentage = Math.round((this.quizScore / totalQuestions) * 100);
            scoreElement.innerHTML = `
                <strong>Skor Anda: ${this.quizScore}/${totalQuestions} (${percentage}%)</strong>
                ${percentage >= 70 ? '🎉 Excellent!' : percentage >= 50 ? '👍 Good job!' : '💪 Keep learning!'}
            `;
        } else {
            scoreElement.innerHTML = `<strong>Progres: ${answeredQuestions}/${totalQuestions} pertanyaan</strong>`;
        }
    }

    // Setup reflection functionality
    setupReflection() {
        const saveButton = document.getElementById('save-reflection');
        const reflectionText = document.getElementById('reflection-text');
        const statusElement = document.getElementById('reflection-status');

        saveButton.addEventListener('click', () => {
            const reflection = reflectionText.value.trim();
            
            if (reflection.length < 10) {
                this.showStatus('Refleksi terlalu pendek. Mohon tuliskan minimal 10 karakter.', 'error');
                return;
            }

            // Save to localStorage
            localStorage.setItem('music-reflection', reflection);
            localStorage.setItem('music-reflection-date', new Date().toISOString());
            
            this.showStatus('Refleksi berhasil disimpan! 💾', 'success');
        });

        // Auto-save every 30 seconds if there's content
        setInterval(() => {
            const reflection = reflectionText.value.trim();
            if (reflection.length > 10) {
                localStorage.setItem('music-reflection-draft', reflection);
            }
        }, 30000);
    }

    // Load saved reflection from localStorage
    loadSavedReflection() {
        const savedReflection = localStorage.getItem('music-reflection');
        const savedDraft = localStorage.getItem('music-reflection-draft');
        const reflectionText = document.getElementById('reflection-text');

        if (savedReflection) {
            reflectionText.value = savedReflection;
            const saveDate = localStorage.getItem('music-reflection-date');
            if (saveDate) {
                const date = new Date(saveDate).toLocaleString('id-ID');
                this.showStatus(`Refleksi terakhir disimpan pada: ${date}`, 'info');
            }
        } else if (savedDraft) {
            reflectionText.value = savedDraft;
            this.showStatus('Draft refleksi dimuat dari penyimpanan otomatis', 'info');
        }
    }

    // Show status message
    showStatus(message, type) {
        const statusElement = document.getElementById('reflection-status');
        statusElement.textContent = message;
        statusElement.className = `status-message ${type}`;
        
        // Clear status after 5 seconds
        setTimeout(() => {
            statusElement.textContent = '';
            statusElement.className = 'status-message';
        }, 5000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new EducationalApp();
});

// Add some utility functions for enhanced user experience
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for better navigation
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            setTimeout(() => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }, 100);
        });
    });

    // Keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.altKey) {
            switch(e.key) {
                case '1':
                    document.querySelector('[data-section="tujuan"]').click();
                    e.preventDefault();
                    break;
                case '2':
                    document.querySelector('[data-section="apersepsi"]').click();
                    e.preventDefault();
                    break;
                case '3':
                    document.querySelector('[data-section="aktivitas"]').click();
                    e.preventDefault();
                    break;
                case '4':
                    document.querySelector('[data-section="asesmen"]').click();
                    e.preventDefault();
                    break;
            }
        }
    });
});
