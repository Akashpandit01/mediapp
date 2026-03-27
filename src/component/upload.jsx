import axios from "axios";
import { useState } from "react";
function Upload({onUpload}){
    const [files,setFiles]=useState([]);

    const handleupload =async () =>{
       try {
         const formData=new FormData();
         for(let i=0;i<files.length;i++){
                formData.append("files",files[i]);
         }
       await axios.post("http://localhost:3000/media/upload",formData);
         alert("uploaded succesfully");
     
       } catch (error) {
         console.log(error)
       }
    }
    return (<>
    
     <input type="file" multiple onChange={(e)=>setFiles(e.target.files)}/>

   <button onClick={handleupload}>Upload</button>
    </>)
}
export default Upload;