const Quiz = () => {
  const questionBank = [
    {
      question: "What is the capital of France?",
      options: ["Berlin", "London", "Paris", "Rome"],
      answer: "Paris",
    },
    {
      question: "Which language is used for web apps?",
      options: ["PHP", "Python", "Javascript", "All"],
      answer: "All",
    },
    {
      question: "Who is the current CEO of Tesla?",
      options: ["Jeff Bezos", "Elon Musk", "Bill Gates", "Tony Stark"],
      answer: "Elon Musk",
    },
    {
      question: "Trang có yêu Hoàng không?",
      options: ["Không", "Có"],
      answer: "Có",
    },
  ];
  return (
    <div>
      <h2>Question 1</h2>
      <p className="question">{questionBank[0].question}</p>

      {questionBank[0].options.map((option) => {
        return <button class="option">{option}</button>;
      })}

      <div className="nav-buttons">
        <button>Previous</button>
        <button>Next</button>
      </div>
    </div>
  );
};

export default Quiz;
