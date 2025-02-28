import { Routes, Route,  useLocation } from 'react-router-dom';
import { AuthProvider } from './AuthContext.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import HomeNav from './HomeNav.jsx';
import HomeImg from './HomeImg.jsx';
import LearnMore from './pages/LearnMore.jsx';
import Interface from './Interface.jsx';
import InterfaceNav from './InterfaceNav.jsx';
import Ideas from './Ideas.jsx';
import Help from './pages/Help.jsx';
import InterfaceClass9 from './Interfaces/InterfaceClass9.jsx';
import InterfaceClass10 from './Interfaces/InterfaceClass10.jsx';
import InterfaceClass11 from './Interfaces/InterfaceClass11.jsx';
import InterfaceClass12 from './Interfaces/InterfaceClass12.jsx';
import PracticeSetClass9 from './Interfaces/9thClasses/PracticeSetClass9.jsx';
import PracticeSetClass10 from './Interfaces/10thClasses/PracticeSetClass10.jsx';
import PracticeSetClass11 from './Interfaces/11thClasses/QuizClass11.jsx';
import PracticeSetClass12 from './Interfaces/12thClasses/PracticeSetClass12.jsx';
import ImpQAClass9 from './Interfaces/9thClasses/ImpQAClass9.jsx';
import ImpQAClass10 from './Interfaces/10thClasses/ImpQAClass10.jsx';
import ImpQAClass11 from './Interfaces/11thClasses/ImpQAClass11.jsx';
import ImpQAClass12 from './Interfaces/12thClasses/ImpQAClass12.jsx';
import QuizClass9 from './Interfaces/9thClasses/QuizClass9.jsx';
import QuizClass10 from './Interfaces/10thClasses/QuizClass10.jsx';
import QuizClass11 from './Interfaces/11thClasses/QuizClass11.jsx';
import QuizClass12 from './Interfaces/12thClasses/QuizClass12.jsx';

import ShowNoOfQuiz from './Interfaces/classesComponents/ShowNoOfQuiz.jsx';
import ShowNoOfPracticeSets from './Interfaces/classesComponents/ShowNoOfPracticeSets.jsx';
import ShowQuizes from './Interfaces/classesComponents/ShowQuizzes.jsx';
import ShowNoOfImpQA from './Interfaces/classesComponents/ShowNoOfImpQA.jsx';

//profiles________________

import Profile from './pages/Profile.jsx';


// Helper component for routes with InterfaceNav
// eslint-disable-next-line react/prop-types
const WithInterfaceNav = ({ children }) => (
  <>
    <InterfaceNav />
    {children}
  </>
);

function App() {
  const location = useLocation();

  // Optimized paths for which HomeNav should not appear
  const noHomeNavPaths = [
    '/learnMore', '/interface', '/ideas', '/interface/nav', '/help', '/interface/class9', '/interface/class10', 
    '/interface/class11', '/interface/class12', '/class9/practiceset', '/class10/practiceset', '/class11/practiceset', 
    '/class12/practiceset', '/class9/impQA', '/class10/impQA', '/class11/impQA', '/class12/impQA', '/class9/quiz', 
    '/class10/quiz', '/class11/quiz', '/class12/quiz', '/class/quiz',
     // Specific Route for quizes 9 
    '/interfaces/9class/quiz/math','/interfaces/9class/quiz/science','/interfaces/9class/quiz/socialscience',
    '/interfaces/9class/quiz/english','/interfaces/9class/quiz/hindi',
     // Specific Route for practice sets 9 
    '/interfaces/9class/practicesets/math','/interfaces/9class/practicesets/science',
    '/interfaces/9class/practicesets/socialscience','/interfaces/9class/practicesets/english',
    '/interfaces/9class/practicesets/hindi',
    // Specific Route for Important Questions With Answer 9 
    '/interfaces/9class/impqa/math','/interfaces/9class/impqa/science','/interfaces/9class/impqa/socialscience',
    '/interfaces/9class/impqa/english','/interfaces/9class/impqa/hindi',

     // Specific Route for quizes 10
    '/interfaces/10class/quiz/math','/interfaces/10class/quiz/science','/interfaces/10class/quiz/socialscience',
    '/interfaces/10class/quiz/english','/interfaces/10class/quiz/hindi',
    // Specific Route for practice sets 10
    '/interfaces/10class/practicesets/math','/interfaces/10class/practicesets/science',
    '/interfaces/10class/practicesets/socialscience','/interfaces/10class/practicesets/english',
    '/interfaces/10class/practicesets/hindi',
    // Specific Route for Important Questions With Answer 10 
    '/interfaces/10class/impqa/math','/interfaces/10class/impqa/science','/interfaces/10class/impqa/socialscience',
    '/interfaces/10class/impqa/english','/interfaces/10class/impqa/hindi',

    // Specific Route for quizes 11
    '/interfaces/11class/quiz/math','/interfaces/11class/quiz/physics', '/interfaces/11class/quiz/chemistry', 
    '/interfaces/11class/quiz/biology', '/interfaces/11class/quiz/english', '/interfaces/11class/quiz/accountancy', 
    '/interfaces/11class/quiz/business', '/interfaces/11class/quiz/economics', '/interfaces/11class/quiz/history', 
    '/interfaces/11class/quiz/politicalscience', '/interfaces/11class/quiz/geography',
    // Specific Route for practice sets 11
    '/interfaces/11class/practicesets/math','/interfaces/11class/practicesets/physics',
    '/interfaces/11class/practicesets/chemistry', '/interfaces/11class/practicesets/biology', 
    '/interfaces/11class/practicesets/english', '/interfaces/11class/practicesets/accountancy', 
    '/interfaces/11class/practicesets/business', '/interfaces/11class/practicesets/economics',
    '/interfaces/11class/practicesets/history', '/interfaces/11class/practicesets/politicalscience',
    '/interfaces/11class/practicesets/geography',
    // Specific Route for Important Questions With Answer 11
    '/interfaces/11class/impqa/math','/interfaces/11class/impqa/physics', '/interfaces/11class/impqa/chemistry', 
    '/interfaces/11class/impqa/biology', '/interfaces/11class/impqa/english', '/interfaces/11class/impqa/accountancy', 
    '/interfaces/11class/impqa/business', '/interfaces/11class/impqa/economics', '/interfaces/11class/impqa/history', 
    '/interfaces/11class/impqa/politicalscience', '/interfaces/11class/impqa/geography',

    // Specific Route for quizes 12
    '/interfaces/12class/quiz/math','/interfaces/12class/quiz/physics', '/interfaces/12class/quiz/chemistry', 
    '/interfaces/12class/quiz/biology', '/interfaces/12class/quiz/english', '/interfaces/12class/quiz/accountancy', 
    '/interfaces/12class/quiz/business', '/interfaces/12class/quiz/economics', '/interfaces/12class/quiz/history', 
    '/interfaces/12class/quiz/politicalscience', '/interfaces/12class/quiz/geography',
    // Specific Route for practice sets 12
    '/interfaces/12class/practicesets/math','/interfaces/12class/practicesets/physics',
    '/interfaces/12class/practicesets/chemistry', '/interfaces/12class/practicesets/biology', 
    '/interfaces/12class/practicesets/english', '/interfaces/12class/practicesets/accountancy', 
    '/interfaces/12class/practicesets/business', '/interfaces/12class/practicesets/economics',
    '/interfaces/12class/practicesets/history', '/interfaces/12class/practicesets/politicalscience',
    '/interfaces/12class/practicesets/geography',
    // Specific Route for Important Questions With Answer 12
    '/interfaces/12class/impqa/math','/interfaces/12class/impqa/physics', '/interfaces/12class/impqa/chemistry', 
    '/interfaces/12class/impqa/biology', '/interfaces/12class/impqa/english', '/interfaces/12class/impqa/accountancy', 
    '/interfaces/12class/impqa/business', '/interfaces/12class/impqa/economics', '/interfaces/12class/impqa/history', 
    '/interfaces/12class/impqa/politicalscience', '/interfaces/12class/impqa/geography',

    //Profile______________
    '/profile',
  ];

  // Check if current path should hide HomeNav
  const isNoHomeNav = noHomeNavPaths.some((path) =>
    location.pathname.startsWith(path)
  );

  return (
        
        <AuthProvider>
                 
      {/* Render HomeNav conditionally */}
      {!isNoHomeNav && <HomeNav />}

      <Routes>
{/* Routes for normal pages */}
        <Route path="/" element={<><HomeImg /></>} />
        <Route path="/learnMore" element={<LearnMore />} />

        
        
          {/* Routes with InterfaceNav wrapper */}
          <Route path="/interface/nav" element={<ProtectedRoute><WithInterfaceNav><Interface /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/ideas" element={<ProtectedRoute><WithInterfaceNav><Ideas /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/help" element={<ProtectedRoute><WithInterfaceNav><Help /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/interface/class9" element={<ProtectedRoute><WithInterfaceNav><InterfaceClass9 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/interface/class10" element={<ProtectedRoute><WithInterfaceNav><InterfaceClass10 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/interface/class11" element={<ProtectedRoute><WithInterfaceNav><InterfaceClass11 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/interface/class12" element={<ProtectedRoute><WithInterfaceNav><InterfaceClass12 /></WithInterfaceNav></ProtectedRoute>} />

          {/* Dynamic Route for class 9, 10, 11, 12 practice sets */}
          <Route path="/class9/practiceset" element={<ProtectedRoute><WithInterfaceNav><PracticeSetClass9 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/class10/practiceset" element={<ProtectedRoute><WithInterfaceNav><PracticeSetClass10 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/class11/practiceset" element={<ProtectedRoute><WithInterfaceNav><PracticeSetClass11 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/class12/practiceset" element={<ProtectedRoute><WithInterfaceNav><PracticeSetClass12 /></WithInterfaceNav></ProtectedRoute>} />

          {/* Dynamic Route for class 9, 10, 11, 12 Important Questions with Answer */}
          <Route path="/class9/impQA" element={<ProtectedRoute><WithInterfaceNav><ImpQAClass9 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/class10/impQA" element={<ProtectedRoute><WithInterfaceNav><ImpQAClass10 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/class11/impQA" element={<ProtectedRoute><WithInterfaceNav><ImpQAClass11 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/class12/impQA" element={<ProtectedRoute><WithInterfaceNav><ImpQAClass12 /></WithInterfaceNav></ProtectedRoute>} />

          {/* Dynamic Route for class 9, 10, 11, 12 Quiz */}
          <Route path="/class9/quiz" element={<ProtectedRoute><WithInterfaceNav><QuizClass9 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/class10/quiz" element={<ProtectedRoute><WithInterfaceNav><QuizClass10 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/class11/quiz" element={<ProtectedRoute><WithInterfaceNav><QuizClass11 /></WithInterfaceNav></ProtectedRoute>} />
          <Route path="/class12/quiz" element={<ProtectedRoute><WithInterfaceNav><QuizClass12 /></WithInterfaceNav></ProtectedRoute>} />
        
{/* Specific Route for quizes 9 */}
        <Route path="/interfaces/9class/quiz/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/quiz/science" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/quiz/socialscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/quiz/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/quiz/hindi" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
{/* Specific Route for practice sets 9 */}
        <Route path="/interfaces/9class/practicesets/science" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/practicesets/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/practicesets/socialscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/practicesets/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/practicesets/hindi" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
{/* Specific Route for important questions with answer 9 */}
        <Route path="/interfaces/9class/impqa/science" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/impqa/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/impqa/socialscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/impqa/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/9class/impqa/hindi" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />

{/* Specific Route for quizes 10 */}
        <Route path="/interfaces/10class/quiz/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/quiz/science" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/quiz/socialscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/quiz/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/quiz/hindi" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
{/* Specific Route for practice sets 10 */}
        <Route path="/interfaces/10class/practicesets/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/practicesets/science" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/practicesets/socialscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/practicesets/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/practicesets/hindi" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
{/* Specific Route for important questions with answer 10 */}
        <Route path="/interfaces/10class/impqa/science" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/impqa/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/impqa/socialscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/impqa/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/10class/impqa/hindi" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />

{/* Specific Route for quizes 11 */}
        <Route path="/interfaces/11class/quiz/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/quiz/physics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/quiz/chemistry" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/quiz/biology" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/quiz/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/quiz/accountancy" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/quiz/business" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/quiz/economics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/quiz/history" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/quiz/politicalscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/quiz/geography" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
{/* Specific Route for practice sets 11 */}
        <Route path="/interfaces/11class/practicesets/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/practicesets/physics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/practicesets/chemistry" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/practicesets/biology" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/practicesets/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/practicesets/accountancy" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/practicesets/business" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/practicesets/economics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/practicesets/history" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/practicesets/politicalscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/practicesets/geography" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
{/* Specific Route for Important Questions With Answer 11 */}
        <Route path="/interfaces/11class/impqa/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/impqa/physics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/impqa/chemistry" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/impqa/biology" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/impqa/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/impqa/accountancy" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/impqa/business" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/impqa/economics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/impqa/history" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/impqa/politicalscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/11class/impqa/geography" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />

        {/* Specific Route for quizes 12 */}
        <Route path="/interfaces/12class/quiz/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/quiz/physics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/quiz/chemistry" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/quiz/biology" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/quiz/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/quiz/accountancy" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/quiz/business" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/quiz/economics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/quiz/history" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/quiz/politicalscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/quiz/geography" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfQuiz /></WithInterfaceNav></ProtectedRoute>} />
{/* Specific Route for practice sets 12 */}
        <Route path="/interfaces/12class/practicesets/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/practicesets/physics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/practicesets/chemistry" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/practicesets/biology" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/practicesets/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/practicesets/accountancy" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/practicesets/business" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/practicesets/economics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/practicesets/history" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/practicesets/politicalscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/practicesets/geography" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfPracticeSets /></WithInterfaceNav></ProtectedRoute>} />
{/* Specific Route for Important Questions With Answer 12 */}
        <Route path="/interfaces/12class/impqa/math" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/impqa/physics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/impqa/chemistry" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/impqa/biology" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/impqa/english" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/impqa/accountancy" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/impqa/business" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/impqa/economics" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/impqa/history" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/impqa/politicalscience" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />
        <Route path="/interfaces/12class/impqa/geography" element={<ProtectedRoute><WithInterfaceNav><ShowNoOfImpQA /></WithInterfaceNav></ProtectedRoute>} />

        <Route path="/class/quiz/:quizId" element={<ProtectedRoute><ShowQuizes /></ProtectedRoute>}/>
{/* Profile____________________________ */}
        <Route path="/profile" element={<ProtectedRoute><WithInterfaceNav><Profile /></WithInterfaceNav></ProtectedRoute>}/>
      
   
        {/* Fallback Route for undefined paths */}
        <Route path="*" element={<div style={{ padding: '20px' }}>Page Not Found</div>} />
      </Routes>
      </AuthProvider>
  );
}

export default App;
