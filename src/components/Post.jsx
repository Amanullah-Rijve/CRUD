import React from 'react'
import { useEffect,useState } from 'react';
import { getApi } from '../API/Get';
import { DelApi } from '../API/Get';
import Form from './Form';

function Post() {
    const[data,setData]= useState([])
    const[uppData,setUppData] = useState({})

    const getPost = async()=>{
    const res = await getApi();
    console.log(res);
    setData(res.data)
    }

  useEffect(()=>{
    getPost();
  },[]);

//   delete

const handleClick = async(id)=>{
    const res = await DelApi(id)
    if(res.status === 200){
        const newUp= data.filter((curPost)=>{
            return curPost.id != id
        })
        setData(newUp);
    }
}

// edit

const handleUpp = (currEl)=> setUppData(currEl)

  return (
    <>
    <div className='section-post'>
        <div className="form">
        <Form data={data} setData = {setData} uppData={uppData} setUppData={setUppData} ></Form>
    </div>
    <ul>
        {
            data? data.map((currEl)=>{
                const {id,body,title}  = currEl
                return<li key={id}>
                <p>{id}</p>    
                <h3>Title:{title}</h3>
                <p>Body:{body}</p>
                <button className='btn-1' onClick={()=>handleUpp(currEl)} >Edit</button>
                <button className='btn-2'onClick={()=>handleClick(id)} >Delete</button>
                </li>
            }):<p>loading...</p>
        }
    </ul>
    </div>
    </>
  )
}

export default Post