export interface Todo {
  id: number;
  description: string;
  done: boolean;
}

export default function TodoList({
  todos,
  itemsRef,
  update,
  remove,
}: {
  todos: Todo[];
  itemsRef: React.RefObject<Map<number, HTMLLIElement>>;
  update: (todo: Todo) => void;
  remove: (id: number) => void;
}) {
  return (
    <ul>
      {todos.map((todo) => (
        <li
          className="todo"
          key={todo.id}
          data-done={todo.done}
          ref={(el) => {
            if (el) {
              itemsRef.current.set(todo.id, el);
            } else {
              itemsRef.current.delete(todo.id);
            }
          }}
        >
          <label htmlFor={`checkbox-${todo.id}`}>
            <input
              id={`checkbox-${todo.id}`}
              type="checkbox"
              checked={todo.done}
              onChange={(e) => update({ ...todo, done: e.target.checked })}
            />
            <span>{todo.description}</span>
          </label>
          <button onClick={() => remove(todo.id)} aria-label="Remove">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path className="icon" />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  );
}
