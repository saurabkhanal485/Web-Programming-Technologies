import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {

  const [data, setData] =useState([]);
  const [loading, setLoading] =useState(true);
  const[error, setError] = useState(null);
  const[btnClick, setBtnClick] = useState(false);

  const btnClickHandler = () => {
    setBtnClick(true);
    axios.get("https://jsonplaceholder.typicode.com/posts")
    .then((response) => {
      setData(response.data);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    })
  }

  return (
    <>
     <div>
     <button type='button' onClick={btnClickHandler}> Load </button>
       <h1>Post</h1>
       {btnClick && loading && <div>Loading...</div>}
       {btnClick && error && <div> Error : {error}</div>}

       {btnClick && data && 
      <table border="1">

        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
          </tr>
        </thead>
        <tbody>
        {data.map((post) => (
          <tr key = {post.id}>
          <td > {post.id} </td>
          <td> {post.title}</td>
          </tr>
        ))}
      </tbody>
      </table>}
     </div>
    </>
  )

}

export default App
