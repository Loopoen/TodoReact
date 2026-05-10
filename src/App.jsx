
import { React,useState, useMemo, useCallback } from 'react'
import Child from './Child'
import useTodo from './hook/useTodo'
import TodoContext from './Context/TodoContext'
import SearchBox from './components/SearchBox'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const todoData = useTodo()

  return(
    <TodoContext.Provider value={todoData} >
      <div style={{padding:"30px", fontFamily:"Arial"}}>
          <h1>
             Todo
          </h1>

          <h2>
            Total Todo:
            {todoData.total}

            <SearchBox />
            <TodoForm />
            <TodoList/>
          </h2>
          
      </div>
    </TodoContext.Provider>
  )
}

export default App
