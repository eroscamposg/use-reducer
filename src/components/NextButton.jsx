import { useQuiz } from '../contexts/QuizContext';

function NextButton() {
  const { answer, index, numQuestions, dispatch } = useQuiz();

  if (answer === null) return null;

  if (index < numQuestions - 1)
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: 'quizzes/nextQuestion' })}
      >
        Next
      </button>
    );
  else
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: 'quizzes/finish' })}
      >
        Finish
      </button>
    );
}

export default NextButton;
