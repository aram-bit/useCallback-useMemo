import React from "react";

function Title() {
  console.log("rendering useCallback demo");

  return <h2>useCallback Demo</h2>;
}

export default React.memo(Title);
