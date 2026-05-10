import { useContext } from "react";
import TodoContext from "../Context/TodoContext";
import TodoItem from "./TodoItem";

function TodoList (){
    const {filteredTodos } = useContext(TodoContext)
    console.log(filteredTodos)

    return(
        <ul>

            {
                filteredTodos.map(todo=>(
                    <TodoItem key={todo.id} todo={todo} />
                ))
            }
        </ul>
    )
}

export default TodoList