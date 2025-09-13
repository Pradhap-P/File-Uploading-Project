import React from "react";
import FileUpload from "./FileUpload";

function App() {
  return (
    <>
      <div>
        <FileUpload 
        maxLength={"5 MB"}
        format={".xlsx"}
        />
      </div>
    </>
  );
}

export default App;