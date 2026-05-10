import { useContext, useState } from "react";
import TodoContext from "../Context/TodoContext";

function TodoForm(){
    const [text, setText] = useState("")

    const {addTodo} = useContext(TodoContext)

    function handleSubmit (e){

        e.preventDefault()

        if(!text.trim()) return

        addTodo(text)

        setText("")

       
    } 

     return(

            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Nhap toto" value={text} onChange={(e)=>setText(e.target.value)} style={{padding: "10px", width:"300px" }} />
                
                <button style={{marginLeft:"10px", padding:"10px"}}>Add</button>


            </form>
        )
}
export default TodoForm