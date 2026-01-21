import { useState } from "react";
import College from "./College";
import { SubjectContext } from "./ContextData";


function App() {
  const [sub, setSub] = useState()
  return (
    < >
      <div style={{ background: 'yellow', padding: 8 }}>
        <SubjectContext.Provider value={sub}>


          <select value={sub} onChange={(e) => setSub(e.target.value)}>
            <option value="">select subject</option>
            <option value="Maths">Maths</option>
            <option value="History">History</option>
            <option value="English">English</option>
          </select>

          <h3>Context Api</h3>
          <button onClick={()=>setSub('')}>Clear Subject</button>
          <College></College>
        </SubjectContext.Provider>
      </div>
    </>
  );
}

export default App;

/**
 createContext: to initiate Context Api.
 Provider: use for update or provide data.
 useContext: get data from context Api
 */