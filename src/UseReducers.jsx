// import { useReducer } from "react";

// export default function UseReducers() {
//   const initState = {
//     counter: 0,
//   };

//   function reducer(state, action) {
//     switch (action.type) {
//       case "increment":
//         return { counter: state.counter + 1 };

//       case "decrement":
//         return { counter: state.counter - 1 };

//       case "reset":
//         return { counter: 0 };

//       default:
//         return state;
//     }
//   }

//   const [state, dispatch] = useReducer(reducer, initState);

//   return (
//     <>
//       <h1>Counter: {state.counter}</h1>

//       <button onClick={() => dispatch({ type: "increment" })}>
//         Increment
//       </button>

//       <button onClick={() => dispatch({ type: "decrement" })}>
//         Decrement
//       </button>

//       <button onClick={() => dispatch({ type: "reset" })}>
//         Reset
//       </button>
//     </>
//   );
// }


import { useReducer } from "react";

function UseReducer() {
    const initState = {
        input: "",
        tasks: [],
        isEditing: false,
        editId: null,
    };

    function reducer(state, action) {
        switch (action.type) {
            case "inputChange": {
                return { ...state, input: action.payload };
            }

            case "addTask": {
                if (!state.input.trim()) return state;

             
                if (state.isEditing) {
                    return {
                        ...state,
                        tasks: state.tasks.map((obj) =>
                            obj.id === state.editId
                                ? { ...obj, task: state.input.trim() }
                                : obj
                        ),
                        input: "",
                        isEditing: false,
                        editId: null,
                    };
                }

               
                return {
                    ...state,
                    tasks: [
                        ...state.tasks,
                        { id: Date.now(), task: state.input.trim() },
                    ],
                    input: "",
                };
            }

            case "editTask": {
                return {
                    ...state,
                    isEditing: true,
                    editId: action.payload,
                    input: state.tasks.find((obj) => obj.id === action.payload).task,
                };
            }

            case "deleteTask": {
                return {
                    ...state,
                    tasks: state.tasks.filter((obj) => obj.id !== action.payload),
                };
            }

            default:
                return state;
        }
    }

    const [state, dispatch] = useReducer(reducer, initState);

    return (
        <>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    dispatch({ type: "addTask" });
                }}
            >
                <input
                    type="text"
                    value={state.input}
                    placeholder="Enter Task"
                    onChange={(e) =>
                        dispatch({ type: "inputChange", payload: e.target.value })
                    }
                />

                <button type="submit">
                    {state.isEditing ? "Save Task" : "Add Task"}
                </button>
            </form>

            <ul>
                {state.tasks.map((e) => (
                    <li key={e.id} style={{ margin: "10px 0" }}>
                        <span style={{ marginRight: "10px" }}>{e.task}</span>

                        <button onClick={() => dispatch({ type: "editTask", payload: e.id })}>
                            Edit
                        </button>

                        <button
                            style={{ marginLeft: "10px" }}
                            onClick={() => dispatch({ type: "deleteTask", payload: e.id })}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default UseReducer;
