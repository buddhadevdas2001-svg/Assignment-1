import Counter from "./tasks/Task1-Counter/Counter";
import PasswordToggle from "./tasks/Task2-PasswordToggle/PasswordToggle";
import LikeButton from "./tasks/Task3-LikeButton/LikeButton";
import Accordion from "./tasks/Task4-Accordion/Accordion";
import Quiz from "./tasks/Task5-Quiz/Quiz";

function App() {
  return (
    <div className="app-container">
      <h1>React useState Project</h1>

      <div className="task">
        <h2>Task 1: Counter</h2>
        <Counter />
      </div>

      <div className="task">
        <h2>Task 2: Password Toggle</h2>
        <PasswordToggle />
      </div>

      <div className="task">
        <h2>Task 3: Like Button</h2>
        <LikeButton />
      </div>

      <div className="task">
        <h2>Task 4: Accordion</h2>
        <Accordion />
      </div>

      <div className="task">
        <h2>Task 5: Quiz App</h2>
        <Quiz />
      </div>
    </div>
  );
}

export default App
