import react, {useState } from "react";


function TodoPage() {
    const [text, setText] = useState("");
    const [todos, setTodos] = useState("");


return (
    <input type="text" onChange={(e) => setText(e.target.value)} placeholder="Add your Todo">
        <button onClick={() => setTodos({todos, text})}>+</button>
        <button onClick={() => setTodos({todos, text})}>-</button>
        <p>{todos}</p>
    </input>
);
};

export default TodoPage;