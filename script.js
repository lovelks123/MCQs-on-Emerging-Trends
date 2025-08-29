const quizQuestions = [
    {
        question: "Which of the following is NOT a characteristic of Big Data?",
        opt1: "Volume",
        opt2: "Velocity",
        opt3: "Variety",
        opt4: "Validity",
        correct: "opt4",
    },
    
	{
        question: "Big Data is difficult to process using:",
        opt1: "Cloud Computing",
        opt2: "Traditional DBMS tools",
        opt3: "Artificial Intelligence",
        opt4: "None of these",
        correct: "opt2",
    },
	{
        question: "Which term describes the usefulness and business importance of Big Data?",
        opt1: "Veracity",
        opt2: "Variety",
        opt3: "Value",
        opt4: "Velocity",
        correct: "opt3",
    },
	{
        question: "An example of unstructured data is:",
        opt1: "A database table",
        opt2: "A text document",
        opt3: "An image or video file",
        opt4: "A spreadsheet",
        correct: "opt3",
    },
	{
        question: "Artificial Intelligence is the simulation of:",
        opt1: "Machine functions",
        opt2: "Human intelligence",
        opt3: "Database queries",
        opt4: "Robot sensors",
        correct: "opt2",
    },
	{
        question: "Siri, Alexa, and Google Now are examples of:",
        opt1: "Expert Systems",
        opt2: "Natural Language Processing only",
        opt3: "Intelligent Digital Assistants powered by AI",
        opt4: "Virtual Reality tools",
        correct: "opt3",
    },
	
	{
        question: "Which of these is NOT an application of AI?",
        opt1: "Machine Vision",
        opt2: "Speech Recognition",
        opt3: "Virtual Reality",
        opt4: "Expert Systems",
        correct: "opt3",
    },
	{
        question: "AI helps machines in:",
        opt1: "Copying data only",
        opt2: "Problem-solving and decision-making",
        opt3: "Only storing large amounts of data",
        opt4: "Generating electricity",
        correct: "opt2",
    },
	{
        question: "A chatbot understanding user queries is an example of:",
        opt1: "Robotics",
        opt2: "Big Data",
        opt3: "Natural Language Processing",
        opt4: "Virtual Reality",
        correct: "opt3",
    },
	{
        question: "The field that makes machines imitate human thinking is:",
        opt1: "Big Data",
        opt2: "Robotics",
        opt3: "Artificial Intelligence",
        opt4: "Cloud Computing",
        correct: "opt3",
    },
	{
        question: "Machine Learning is a branch of",
        opt1: "Data Science",
        opt2: "Artificial Intelligence",
        opt3: "Robotics",
        opt4: "Networking",
        correct: "opt2",
    },
	{
        question: "Drones and robots become adaptable to changing environments using:",
        opt1: "Big Data",
        opt2: "Artificial Intelligence",
        opt3: "Machine Learning",
        opt4: "Cloud Services",
        correct: "opt3",
    },
	{
        question: "The main goal of NLP is to:",
        opt1: "Teach humans computer languages",
        opt2: "Enable computers to understand human languages",
        opt3: "Store natural data",
        opt4: "Make robots walk",
        correct: "opt2",
    },
	{
        question: "Which of the following is an application of NLP?",
        opt1: "Sentiment analysis",
        opt2: "Machine translation",
        opt3: "Search engines",
        opt4: "All of these",
        correct: "opt4",
	},
	{
        question: "The branch of AI that deals with human language is:",
        opt1: "Robotics",
        opt2: "NLP",
        opt3: "Cloud Services",
        opt4: "IoT",
        correct: "opt2",
    },
	{
		question: "Immersive experiences mainly aim to:",
		opt1: "Reduce human senses",
        opt2: "Stimulate senses for realistic interaction",
        opt3: "Store more data",
        opt4: "None of these",
        correct: "opt2",
    },
	{
        question: "VR requires:",
        opt1: "Special VR headsets",
        opt2: "Just a smartphone without apps",
        opt3: "Only robots",
        opt4: "Database systems",
        correct: "opt1",
    },
	{
        question: "Augmented Reality (AR) is different from VR because:",
        opt1: "AR completely cuts off the real world",
        opt2: "AR overlays digital content on the real world",
        opt3: "AR does not require devices",
        opt4: "AR is only used in gaming",
        correct: "opt2",
    },
	{
        question: "Snapchat filters are an example of:",
        opt1: "Virtual Reality",
        opt2: "Robotics",
        opt3: "Augmented Reality",
        opt4: "Machine Learning only",
        correct: "opt3",
    },
	{
        question: "Robots that resemble humans are called:",
        opt1: "Androids",
        opt2: "Humanoids",
        opt3: "Machines",
        opt4: "Drones",
        correct: "opt2",
    },
	{
        question: "Robotics combines:",
        opt1: "Mechanical engineering, electronics, and computer science",
        opt2: "Only Artificial Intelligence",
        opt3: "Just electronics",
        opt4: "Only physics",
        correct: "opt1",
    },
	{
        question: "Which of these is an example of a humanoid robot?",
        opt1: "Sophia",
        opt2: "Mars Rover",
        opt3: "Drone",
        opt4: "Alexa",
        correct: "opt1",
    },
	{
        question: "A drone is:",
        opt1: "A type of humanoid robot",
        opt2: "An unmanned aircraft",
        opt3: "A robotic assistant like Siri",
        opt4: "Only used in healthcare",
        correct: "opt2",
    },
	{
        question: "Sensors in robots are used for:",
        opt1: "Decoration only",
        opt2: "Following programmed instructions and sensing environment",
        opt3: "Cloud storage",
        opt4: "Natural Language Processing",
        correct: "opt2",
    },
	{
        question: "Which of the following is an IoT application?",
        opt1: "Smart door lock",
        opt2: "CCTV camera",
        opt3: "Air conditioner with internet control",
        opt4: "All of these",
        correct: "opt4",
    },
	{
        question: "IoT devices can be controlled using:",
        opt1: "Smartphones",
        opt2: "Typewriters",
        opt3: "Landline phones",
        opt4: "None of these",
        correct: "opt1",
    },
	{
        question: "IoT basically connects:",
        opt1: "Only people",
        opt2: "Devices over a network",
        opt3: "Only robots",
        opt4: "Data storage units",
        correct: "opt2",
    },
	{
        question: "Cloud services store data/software on:",
        opt1: "Client computer only",
        opt2: "Service provider’s servers",
        opt3: "USB drives",
        opt4: "Local disks only",
        correct: "opt2",
    },
	{
        question: "IaaS in cloud services provides:",
		opt1: "On-demand software",
        opt2: "Infrastructure like servers and virtual machines",
        opt3: "Search engines",
        opt4: "Only networking",
        correct: "opt2",
    },
	{
        question: "PaaS is mainly for:",
        opt1: "End-users using online apps",
        opt2: "Developing, testing, and deploying applications",
        opt3: "File storage only",
        opt4: "Military robots",
        correct: "opt2",
    },
		
];

// DOM elements
const questionNumberElement = document.getElementById("question-number");
const questionTextElement = document.getElementById("question-txt");
const option1Element = document.getElementById("option1");
const option2Element = document.getElementById("option2");
const option3Element = document.getElementById("option3");
const option4Element = document.getElementById("option4");
const nextButton = document.getElementById("next-button");
const startQuizButton = document.getElementById("start-quiz");
const timerElement = document.getElementById("timer");

let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let timerInterval;
const totalQuestions = quizQuestions.length;

// Function to show the quiz section
function startQuiz() {
    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();

    if (!name || !roll) {
        alert("Please enter your name and roll number to start the quiz.");
        return;
    }

    // Store user info
    localStorage.setItem("name", name);
    localStorage.setItem("roll", roll);

    // Hide user info and show quiz section
    document.getElementById("user-info").style.display = "none";
    document.getElementById("quiz-section").style.display = "block";

    // Display the first question
    showQuestion();
}

// Function to display a question
function showQuestion() {
    if (currentQuestionIndex >= totalQuestions) {
        goToResultPage();
        return;
    }

    // Reset the timer
    resetTimer();

    // Get current question
    const question = quizQuestions[currentQuestionIndex];
    questionNumberElement.textContent = `Question ${currentQuestionIndex + 1}`;
    questionTextElement.textContent = question.question;
    option1Element.textContent = question.opt1;
    option2Element.textContent = question.opt2;
    option3Element.textContent = question.opt3;
    option4Element.textContent = question.opt4;

    // Clear previous selections
    document.querySelectorAll("input[name='opt']").forEach(input => (input.checked = false));
}

// Timer reset function
function resetTimer() {
    clearInterval(timerInterval);
    let timeLeft = 30;
    timerElement.textContent = `Time Left: ${timeLeft}s`;

    timerInterval = setInterval(() => {
        timeLeft -= 1;
        timerElement.textContent = `Time Left: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleNextQuestion();
        }
    }, 1000);
}

// Handle Next button click
function handleNextQuestion() {
    const selectedOption = document.querySelector("input[name='opt']:checked");
    const correctOption = quizQuestions[currentQuestionIndex].correct;

    if (selectedOption) {
        userAnswers.push(selectedOption.id);
        if (selectedOption.id === correctOption) {
            score++;
        }
    } else {
        userAnswers.push(null); // No selection
    }

    currentQuestionIndex++;
    showQuestion();
}

// Go to the result page
function goToResultPage() {
    clearInterval(timerInterval);

    // Store results in localStorage
    localStorage.setItem("score", score);
    localStorage.setItem("totalQuestions", totalQuestions);
    localStorage.setItem("userAnswers", JSON.stringify(userAnswers));
    localStorage.setItem("quizData", JSON.stringify(quizQuestions));

    // Redirect to result page
    window.location.href = "resultpage.html";
}

// Event listeners
startQuizButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", handleNextQuestion);
