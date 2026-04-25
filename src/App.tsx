import { useLayoutEffect, useRef, useState } from "react";
import "./App.css";
import TodoList, { type Todo } from "./TodoList";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [description, setDescription] = useState("");
  const itemsRef = useRef<Map<number, HTMLLIElement>>(new Map());
  const positionsRef = useRef<Map<number, DOMRect>>(new Map());

  function snapshot() {
    itemsRef.current.forEach((el, id) => {
      positionsRef.current.set(id, el.getBoundingClientRect());
    });
  }

  useLayoutEffect(() => {
    itemsRef.current.forEach((el, id) => {
      const first = positionsRef.current.get(id);
      const last = el.getBoundingClientRect();

      if (!first) return;

      const dx = first.left - last.left;
      const dy = first.top - last.top;

      if (dx || dy) {
        el.animate(
          [
            {
              transform: `translate(${dx}px, ${dy}px)`,
            },
            {
              transform: "translate(0, 0)",
            },
          ],
          {
            duration: 300,
            easing: "ease",
          },
        );
      }
    });
  }, [todos]);

  function addTodo() {
    snapshot();
    setTodos([
      { id: todos.length + 1, description: description.trim(), done: false },
      ...todos,
    ]);
    setDescription("");
  }

  function update(todo: Todo) {
    snapshot();
    setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));
  }

  function remove(id: number) {
    snapshot();

    const el = itemsRef.current.get(id);

    if (!el) return;

    const animation = el.animate(
      [
        { transform: "scale(1)", opacity: 1 },
        { transform: "scale(0.8)", opacity: 0 },
      ],
      {
        duration: 200,
        easing: "ease",
        fill: "forwards",
      },
    );

    animation.onfinish = () => setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <div className="grid">
      <input
        type="text"
        placeholder="What needs to be done?"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        onKeyDown={(e) => {
          if (description.trim().length < 1) return;
          if (e.key === "Enter") {
            addTodo();
          }
        }}
      />
      <div>
        <h2>to do</h2>
        <TodoList
          todos={todos.filter((t) => !t.done)}
          itemsRef={itemsRef}
          remove={remove}
          update={update}
        />
      </div>
      <div>
        <h2>done</h2>
        <TodoList
          todos={todos.filter((t) => t.done)}
          itemsRef={itemsRef}
          remove={remove}
          update={update}
        />
      </div>
    </div>
  );
}

export default App;
