import { useState } from "react";

function Quiz({ onResult }) {
  const questions = [
    {
      question: "What type of work do you enjoy?",
      options: [
        {
          text: "Building websites and applications",
          career: "Web Developer"
        },
        {
          text: "Designing creative interfaces",
          career: "UI/UX Designer"
        },
        {
          text: "Working with data and numbers",
          career: "Data Analyst"
        },
        {
          text: "Finding bugs and testing software",
          career: "Software Tester"
        }
      ]
    },
    {
      question: "Which skill interests you the most?",
      options: [
        {
          text: "Programming",
          career: "Python Developer"
        },
        {
          text: "Server and database work",
          career: "Backend Developer"
        },
        {
          text: "Security and ethical hacking",
          career: "Cyber Security Analyst"
        },
        {
          text: "Cloud technology",
          career: "Cloud Engineer"
        }
      ]
    },
    {
      question: "What kind of technology would you like to learn?",
      options: [
        {
          text: "Java and application development",
          career: "Java Developer"
        },
        {
          text: "Frontend and user interfaces",
          career: "Frontend Developer"
        },
        {
          text: "Python and data",
          career: "Python Developer"
        },
        {
          text: "Web development",
          career: "Web Developer"
        }
      ]
    },
    {
      question: "What kind of work environment do you prefer?",
      options: [
        {
          text: "Creative and visual",
          career: "UI/UX Designer"
        },
        {
          text: "Technical and programming",
          career: "Backend Developer"
        },
        {
          text: "Analytical and numbers",
          career: "Data Analyst"
        },
        {
          text: "Security and problem solving",
          career: "Cyber Security Analyst"
        }
      ]
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleAnswer = (career) => {
    const newAnswers = [...answers, career];

    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const careerCount = {};

      newAnswers.forEach((item) => {
        careerCount[item] = (careerCount[item] || 0) + 1;
      });

      let recommendedCareer = newAnswers[0];
      let highestScore = 0;

      Object.keys(careerCount).forEach((career) => {
        if (careerCount[career] > highestScore) {
          highestScore = careerCount[career];
          recommendedCareer = career;
        }
      });

      onResult(recommendedCareer);
    }
  };

  // Progress percentage
  const progress =
    ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="quiz">

      <h1>Career Finder Quiz 🎯</h1>

      <p>
        Answer a few questions and discover a career that
        matches your interests.
      </p>

      <div className="question">

        {/* Question Number */}

        <h3>
          Question {currentQuestion + 1} of {questions.length}
        </h3>

        {/* Progress Bar */}

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p className="progress-text">
          {Math.round(progress)}% Completed
        </p>

        {/* Question */}

        <h2>
          {questions[currentQuestion].question}
        </h2>

        {/* Options */}

        <div className="options">

          {questions[currentQuestion].options.map((option) => (
            <button
              key={option.career}
              onClick={() => handleAnswer(option.career)}
            >
              {option.text}
            </button>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Quiz;