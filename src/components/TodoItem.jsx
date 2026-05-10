import { useContext } from "react"
import TodoContext from "../Context/TodoContext"

function TodoItem({ todo }) {

    
    const {
        deleteTodos,
        toggleTodo
    } = useContext(TodoContext);


    console.log("Render:", todo.text)

    return (
        <li>
            <span
                onClick={() => toggleTodo(todo.id)}
                style={{
                    cursor: "pointer",
                    fontSize: "18px",
                    textDecoration:
                        todo.completed
                            ? "line-through"
                            : "none"
                }}
            >
                {todo.text}
            </span>

                  <button

                onClick={() =>
                    deleteTodos(todo.id)
                }
            >
                Delete
            </button>

        </li>
    )
}

export default TodoItem