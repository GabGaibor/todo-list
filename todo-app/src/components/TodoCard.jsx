export function TodoCard(props) {
  const { todo, handleDeletTodo, todoIndex, handleCompleteTodo } = props;

  return (
    <div className="card todo-item">
      <p>{todo.input}</p>
      <div className="todo-buttons">
        <button onClick={()=>{
          handleCompleteTodo(todoIndex)
        }}
        disabled={todo.complete}>
          <h6>Hecho</h6>
        </button>
        <button onClick={()=>{
          handleDeletTodo(todoIndex)
        }}>
          <h6>Borrar</h6>
        </button>
      </div>
    </div>
  );
}
