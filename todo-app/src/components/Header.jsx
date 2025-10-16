export function Header(props) {
  const{todos} = props
  const todosLenght = todos.length
  const isTaskP = todos.length != 1
  const taskOrTask = isTaskP ? 'tasks':'task'

  return (
    <header>
      <h1 className="text-gradient">Tienes {todosLenght} open {taskOrTask}</h1>
    </header>
  );
}
