import { useQuiz } from '../contexts/QuizContext';
import Options from './Options';

function Question() {
  const { questions, index } = useQuiz();

  const question = questions.at(index);

  return (
    <div className="question">
      <h4>{question.question}</h4>
      <Options question={question}></Options>
    </div>
  );
}

export default Question;
