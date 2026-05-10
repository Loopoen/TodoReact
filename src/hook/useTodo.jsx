import React,  { useCallback, useEffect, useMemo, useState } from "react"

function useTodo(){
    const [todos, setTodos] = useState(() =>{
        const data = localStorage.getItem("totos")


        return data ? JSON.parse(data)
        :[]
    })

    const [search, setSearch] = useState("")

    useEffect(()=>{
        localStorage.setItem("todos", JSON.stringify(todos))

    }, [todos])

    const addTodo = useCallback((text)=>{
        const newTodo = {
            id:Date.now(),
            text,
            completed:false
        }

        setTodos(prev=>[
            ...prev,
            newTodo
        ])
    }, [])

    const deleteTodos = useCallback((id)=>{

        setTodos(prev =>
            prev.filter(todo=>
                todo.id != id
            )
        )
    }, [])

    const toggleTodo = useCallback((id)=>{
        setTodos(prev =>
            prev.map(todo=>
                todo.id === id 
                ?{
                    ...todo, 
                    completed:!todo.completed
                }
                :todo
            )
        )
    }, [])

    const filteredTodos = useMemo(()=>{
        return todos.filter(todo =>
            todo.text
            .toLowerCase()
            .includes(
                search.toLowerCase()
            )
        )
    }, [todos, search])

    const total = useMemo(()=>{
        return todos.length
    }, [[todos]])

    return{
        todos,
        addTodo,
        deleteTodos,
        toggleTodo,
        filteredTodos,
        total,
        search,
        setSearch
    }
    

}

export default useTodo