// Tab Switching Functionality
function switchTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tab => tab.classList.remove('active'));

    // Remove active class from all buttons
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab and highlight button
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

// Quiz Functionality
let currentQuestion = 0;
let score = 0;
let selectedAnswer = false;
const questions = document.querySelectorAll('.question');
const totalQuestions = questions.length;

function selectOption(option, isCorrect) {
    // Remove previous selection
    const options = option.parentNode.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    
    // Select current option
    option.classList.add('selected');
    selectedAnswer = isCorrect;
}

function nextQuestion() {
    if (!selectedAnswer && currentQuestion < totalQuestions - 1) {
        alert('Please select an answer before proceeding!');
        return;
    }

    if (selectedAnswer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < totalQuestions) {
        showQuestion(currentQuestion);
    } else {
        showResults();
    }

    selectedAnswer = false;
    updateProgress();
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion(currentQuestion);
        updateProgress();
    }
}

function showQuestion(index) {
    questions.forEach((q, i) => {
        q.classList.toggle('active', i === index);
    });

    // Update buttons
    document.getElementById('prevBtn').style.display = index > 0 ? 'inline-block' : 'none';
    document.getElementById('nextBtn').textContent = index === totalQuestions - 1 ? 'Finish Quiz' : 'Next →';
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / totalQuestions) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

function showResults() {
    document.querySelector('.quiz-container .question.active').style.display = 'none';
    document.querySelector('.quiz-controls').style.display = 'none';
    document.getElementById('quizResult').style.display = 'block';
    
    const percentage = Math.round((score / totalQuestions) * 100);
    document.getElementById('scoreText').innerHTML = `
        You scored ${score} out of ${totalQuestions} (${percentage}%)<br>
        ${percentage >= 70 ? '🎉 Excellent work!' : percentage >= 50 ? '👍 Good job!' : '📚 Keep learning!'}
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = false;
    
    // Reset all selections
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
    
    // Show first question
    showQuestion(0);
    updateProgress();
    
    // Reset UI
    document.getElementById('quizResult').style.display = 'none';
    document.querySelector('.quiz-controls').style.display = 'flex';
}

// Carousel Functionality
// let currentSlide = 0;
// const slides = document.querySelectorAll('.carousel-slide');
// const totalSlides = slides.length;
// let carouselInterval;

// function updateCarousel() {
//     const carousel = document.getElementById('carousel');
//     carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
    
//     // Update navigation dots
//     const dots = document.querySelectorAll('.nav-dot');
//     dots.forEach((dot, index) => {
//         dot.classList.toggle('active', index === currentSlide);
//     });
// }

// function nextSlide() {
//     currentSlide = (currentSlide + 1) % totalSlides;
//     updateCarousel();
// }

// function prevSlide() {
//     currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
//     updateCarousel();
// }

// function goToSlide(index) {
//     currentSlide = index;
//     updateCarousel();
// }

// function startCarousel() {
//     carouselInterval = setInterval(nextSlide, 4000);
// }

// function stopCarousel() {
//     clearInterval(carouselInterval);
// }

// // Initialize carousel navigation
// function initCarousel() {
//     const navContainer = document.getElementById('carouselNav');
    
//     // Create navigation dots
//     for (let i = 0; i < totalSlides; i++) {
//         const dot = document.createElement('div');
//         dot.className = 'nav-dot';
//         if (i === 0) dot.classList.add('active');
//         dot.onclick = () => goToSlide(i);
//         navContainer.appendChild(dot);
//     }

//     // Add hover events to pause auto-play
//     const carouselContainer = document.querySelector('.carousel-container');
//     carouselContainer.addEventListener('mouseenter', stopCarousel);
//     carouselContainer.addEventListener('mouseleave', startCarousel);

//     startCarousel();
// }

// API Functionality
async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    const resultDiv = document.getElementById('weatherResult');
    
    if (!city) {
        alert('Please enter a city name!');
        return;
    }

    resultDiv.innerHTML = '<div class="loading">🌀 Loading weather data...</div>';

    try {
        // Using OpenWeatherMap API (you would need to replace with your API key)
        // For demo purposes, we'll simulate an API response
        setTimeout(() => {
            const mockWeatherData = {
                temperature: Math.floor(Math.random() * 30) + 10,
                description: ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'][Math.floor(Math.random() * 4)],
                humidity: Math.floor(Math.random() * 40) + 40,
                windSpeed: Math.floor(Math.random() * 20) + 5
            };

            resultDiv.innerHTML = `
                <div class="weather-info">
                    <h4>🌡️ Weather in ${city}</h4>
                    <p><strong>Temperature:</strong> ${mockWeatherData.temperature}°C</p>
                    <p><strong>Condition:</strong> ${mockWeatherData.description}</p>
                    <p><strong>Humidity:</strong> ${mockWeatherData.humidity}%</p>
                    <p><strong>Wind Speed:</strong> ${mockWeatherData.windSpeed} km/h</p>
                </div>
            `;
        }, 1000);
    } catch (error) {
        resultDiv.innerHTML = '<div style="color: red;">❌ Error fetching weather data. Please try again.</div>';
    }
}

async function getJoke() {
    const resultDiv = document.getElementById('jokeResult');
    resultDiv.innerHTML = '<div class="loading">😄 Loading a funny joke...</div>';

    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const joke = await response.json();
        
        resultDiv.innerHTML = `
            <div class="joke-info">
                <h4>😂 Random Joke</h4>
                <p><strong>Setup:</strong> ${joke.setup}</p>
                <p><strong>Punchline:</strong> ${joke.punchline}</p>
            </div>
        `;
    } catch (error) {
        resultDiv.innerHTML = '<div style="color: red;">❌ Error fetching joke. Please try again.</div>';
    }
}

async function getProgrammingJoke() {
    const resultDiv = document.getElementById('jokeResult');
    resultDiv.innerHTML = '<div class="loading">💻 Loading programming humor...</div>';

    try {
        const response = await fetch('https://official-joke-api.appspot.com/jokes/programming/random');
        const jokes = await response.json();
        const joke = jokes[0];
        
        resultDiv.innerHTML = `
            <div class="joke-info">
                <h4>💻 Programming Joke</h4>
                <p><strong>Setup:</strong> ${joke.setup}</p>
                <p><strong>Punchline:</strong> ${joke.punchline}</p>
            </div>
        `;
    } catch (error) {
        resultDiv.innerHTML = '<div style="color: red;">❌ Error fetching programming joke. Please try again.</div>';
    }
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    initCarousel();
    updateProgress();
    
    // Add some random initial data
    setTimeout(() => {
        console.log('🚀 Advanced Web Skills Demo loaded successfully!');
    }, 1000);
});