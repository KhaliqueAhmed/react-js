import { useContext } from "react";
import { SubjectContext } from "./ContextData";


function Subject() {
  const subject=useContext(SubjectContext)
  return (
    < >
    <div style={{background:'red', padding:8}}>
    
      <h3>Subject : {subject}</h3>
      </div>
    </>
  );
}

export default Subject;