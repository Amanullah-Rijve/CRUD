import React, { useEffect, useState } from 'react';
import { postData } from '../API/Get';

function Form({ data, setData, uppData,setUppData }) {
  const [addData, setAddData] = useState({
    title: "",
    body: "",
  });

  useEffect(()=>{
  uppData && setAddData({
    title: uppData.title || "",
    body: uppData.body || "",
  })
  },[uppData])

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addPostData = async () => {
    const res = await postData(addData); 
    if (res.status === 201) {
      setData([...data, res.data]);
      setAddData({ title: "", body: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addPostData();
  }; 

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          placeholder="Enter Title"
          id="title"
          autoComplete="off"
          name="title"
          value={addData.title}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <input
          type="text"
          placeholder="Enter Body"
          id="body"
          autoComplete="off"
          name="body"
          value={addData.body}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <button className="btn-3">Add</button>
      </div>
    </form>
  );
}

export default Form;
