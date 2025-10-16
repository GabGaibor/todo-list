import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Tabs } from "./components/Tabs";
import { TodoInput } from "./components/TodoInput";
import { TodoList } from "./components/TodoList";

function App() {
  //Shifth + Alt + A para comentar un codigo

  /* const todos = [
    { input: "Comprar el pto pasaje", completed: true },
    { input: "Comprar el pto pasaje", completed: true },
    { input: "Comprar el pto pasaje", completed: false },
    { input: "Comprar el pto pasaje", completed: false },
  ]; */

    //2. useaState, muy importante
  const [todos, setTodos] = useState([
    { input: "Comprar el pasaje", completed: true }
  ])
  const [selectedTab, setselectedTab] = useState('Open')

  function handleAddTodo(newTodo){
    const newTodoList = [...todos, {input: newTodo,completed: false}]
    setTodos(newTodoList)

    handleSaveData(newTodoList)
  }

  function handleCompleteTodo(index){
    //update/edit/modify
    let newTodoList=[...todos]
    let completedTodo= todos[index]
    completedTodo['complete']=true
    newTodoList[index]=completedTodo
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }

  function handleDeletTodo(index){
    let newTodoList=todos.filter((val,valIndex)=>{
      return valIndex!==index
    })
    setTodos(newTodoList)
    handleSaveData(newTodoList)
  }

  function handleSaveData(currTodos){
    localStorage.setItem('todo-app', JSON.stringify({todos:currTodos}))
  }

  useEffect(()=>{
    if(!localStorage || !localStorage.getItem('todo-app')){return}
    let db = JSON.parse(localStorage.getItem('todo-app'))
    setTodos(db.todos)
    },[])

  return (
    <>
      <Header todos={todos} />
      <Tabs selectedTab={selectedTab} setselectedTab={setselectedTab} todos={todos} />
      <TodoList handleCompleteTodo={handleCompleteTodo} handleDeletTodo={handleDeletTodo} selectedTab={selectedTab} todos={todos} />
      <TodoInput handleAddTodo={handleAddTodo}/>
    </>
  );
}

export default App;
