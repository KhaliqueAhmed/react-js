import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Learn Redux Toolkit 🚀</h1>
      <AddTodo />
      <Todos />
    </div>
  );
}

export default App;
