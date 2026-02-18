# ReactJS Hooks: useRef()

In the world of React, `useRef()` is like a **secret storage compartment** that stays with your component throughout its entire life, but doesn't cause a scene (a re-render) when you put something in it or take something out.

Think of it as a way to "remember" something without talking to the UI.

---

## 1. The Core Concept: "Persistence without Re-rendering"

When you change a **State** variable (`useState`), React says: *"Oh, something changed! I need to redraw the entire screen to show the update."*

When you change a **Ref** (`useRef`), React says: *"Got it, I'll hold onto that for you,"* but it doesn't move a single pixel on the screen.

### The Syntax

```javascript
const myRef = useRef(initialValue);

```

It returns an object with a single property: `{ current: initialValue }`. You access and modify it via `myRef.current`.

---

## 2. The Two Main Use Cases

### A. Accessing the DOM (Most Common)

Sometimes you need to "touch" the actual HTML element—to focus an input, scroll to a specific spot, or measure a div's width.

```javascript
function TextInputWithFocusButton() {
  const inputEl = useRef(null);

  const onButtonClick = () => {
    // We access the actual HTML <input> element here
    inputEl.current.focus();
  };

  return (
    <>
      <input ref={inputEl} type="text" />
      <button onClick={onButtonClick}>Focus the input</button>
    </>
  );
}

```

### B. Storing "Mutable" Variables

Use this when you need to keep track of a value (like a timer ID, a previous prop value, or a toggle) that shouldn't trigger a new render cycle.

| Feature | `useState` | `useRef` |
| --- | --- | --- |
| **Triggers Re-render?** | Yes | No |
| **Persists between renders?** | Yes | Yes |
| **Updates?** | Asynchronous (scheduled) | Synchronous (immediate) |

---

## 3. The Golden Rules

1. **Don't use it for rendering:** If you are displaying the value on the screen (e.g., `<h1>{myRef.current}</h1>`), use `useState` instead. If you update a ref, the screen won't reflect the change until something else forces a render.
2. **Avoid reading/writing during the "render" phase:** Only modify `ref.current` inside `useEffect` or event handlers. Writing to it directly in the body of your function component can lead to unpredictable behavior.

---
