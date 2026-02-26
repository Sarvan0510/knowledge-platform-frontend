import {useState} from "react";
import API from "../api/axios";

export default function EditArticle(){

 const[title,setTitle]=useState("");
 const[content,setContent]=useState("");

 const improve=async()=>{

 const res=
 await API.post(
 "/articles/ai-improve",
 {title,content}
 );

 setContent(res.data.improvedContent);
 };

 return(
 <div>

 <input
 value={title}
 onChange={e=>setTitle(e.target.value)}
 />

 <textarea
 value={content}
 onChange={e=>setContent(e.target.value)}
 />

 <button onClick={improve}>
 Improve with AI
 </button>

 </div>
 );
}