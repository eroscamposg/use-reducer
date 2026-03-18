import { createContext, useContext, useEffect, useReducer } from 'react';

const QuizContext = createContext();

const SECS_PER_QUESTION = 30;

const initialState = {
  questions: [],

  // 'loading', 'error', 'ready', 'active', 'finished'
  status: 'loading',
  index: 0,
  answer: null,
  points: 0,
  highscore: 0,
  secondsRemaining: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'quizzes/received':
      console.log('on received');
      return {
        ...state,
        questions: action.payload,
        status: 'ready',
      };
    case 'rejected':
      return {
        ...state,
        status: 'error',
      };
    case 'quizzes/start':
      console.log('on start');
      return {
        ...state,
        status: 'active',
        secondsRemaining: state.questions.length * SECS_PER_QUESTION,
      };
    case 'quizzes/newAnswer': {
      const question = state.questions.at(state.index);

      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question.correctOption
            ? state.points + question.points
            : state.points,
      };
    }
    case 'quizzes/nextQuestion':
      return {
        ...state,
        index: state.index + 1,
        answer: null,
      };
    case 'quizzes/finish':
      return {
        ...state,
        answer: null,
        status: 'finished',
        highscore:
          state.points > state.highscore ? state.points : state.highscore,
      };
    case 'quizzes/restart':
      return { ...initialState, questions: state.questions, status: 'ready' };
    case 'quizzes/tick':
      return {
        ...state,
        secondsRemaining: state.secondsRemaining - 1,
        status: state.secondsRemaining === 0 ? 'finished' : state.status,
      };

    default:
      throw new Error('Action unknown');
  }
}

function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const {
    status,
    questions,
    index,
    answer,
    points,
    highscore,
    secondsRemaining,
  } = state;

  const numQuestions = questions.length;

  const maxPoints = questions.reduce((prev, cur) => prev + cur.points, 0);

  // function getQuizzes() {
  //   fetch('http://localhost:8000/questions')
  //     .then((response) => response.json())
  //     .then((data) => dispatch({ type: 'quizzes/received', payload: data }))
  //     .catch(() => dispatch({ type: 'rejected' }));
  // }

  useEffect(() => {
    fetch('http://localhost:8000/questions')
      .then((response) => response.json())
      .then((data) => dispatch({ type: 'quizzes/received', payload: data }))
      .catch(() => dispatch({ type: 'rejected' }));
  }, []);

  return (
    <QuizContext.Provider
      value={{
        status,
        questions,
        index,
        answer,
        points,
        highscore,
        secondsRemaining,
        numQuestions,
        maxPoints,

        dispatch,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

function useQuiz() {
  const context = useContext(QuizContext);
  if (!QuizContext)
    throw new Error(
      'You are trying to use QuizContext outside the QuizProvider'
    );
  return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export { QuizProvider, useQuiz };
