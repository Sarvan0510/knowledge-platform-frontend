import {Link}
from "react-router-dom";

export default function ArticleCard({article}){

 return(

 <div className="bg-white p-5 shadow rounded">

 <h2 className="font-bold">
 {article.title}
 </h2>

 <p className="text-gray-600">
 {article.summary}
 </p>

 <Link
 className="text-blue-500"
 to={`/article/${article.id}`}
 >
 Read →
 </Link>

 </div>

 );
}