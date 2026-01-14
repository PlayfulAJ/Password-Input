import React from "react";

function PasswordForm() {
  const handleTyping = () => {
    console.log(`Typing: password`);
  };

  const handleMouseEnter = () => {
    console.log("mouse is on enter button");
  };

  const handleMouseLeave = () => {
    console.log("Mouse is not on enter button");
  };

  return (
    <div>
      <label htmlFor="password">Enter Password:     </label>
      <input
        id="password"
        type="password"
        placeholder="Type Password Here"
        onChange={handleTyping}
      />
      <button
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        Save
      </button>
    </div>
  );
}

export default PasswordForm;