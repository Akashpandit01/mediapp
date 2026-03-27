import { useState } from "react";
import Upload from "./component/upload";

function App(){
  const [refresh,setRefresh]=useState(false);

  return(<>
  <Upload onUpload={()=>(setRefresh(!refresh))}/>
  
  
  
  </>)
}
export default App;