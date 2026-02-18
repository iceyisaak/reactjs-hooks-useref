import { useRef } from "react";

const Input = () => {
  const inputRef = useRef(null);

  const focusInputHandler = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="Click the button to focus"
      />
      <button onClick={focusInputHandler}>Focus Input</button>
    </div>
  );
};

export default Input;