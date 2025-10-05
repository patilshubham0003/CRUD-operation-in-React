import React, { useEffect, useState } from "react";
import { createApi, updateApi } from "../API/PostApi";



function Form({ setData,datas,setLoading,upadateData,setUpdateData }) {

  // console.log(datas.length);
  let [formData,setFormData] = useState({title:"",body:""})



  let isEmpty = Object.keys(upadateData).length===0;


  
  useEffect(()=>{
     setFormData({title:upadateData.title||"",body:upadateData.body||""})
  },[upadateData])

  let writeData =  (e)=>{
    let value=e.target.value;
    let name = e.target.name;

    setFormData((prev)=>{
        return {...prev,[name]:value}
    })
  }


  let updatedataApi = async()=>{
      try {
        let res = await updateApi(upadateData.id,formData);
      setData((prev)=>{
           return prev.map((currEle)=>{
            return currEle.id===res.data.id ? res.data : currEle;
           })
      })

      setUpdateData({});
      } catch (error) {
        console.error(error.message);
        console.error(error.status);
      }
  }


  let createNewDataApi=async()=>{
   try {
    setLoading(true)
   let res=  await createApi(formData);
   console.log(res);
   if(res.status===201){
    
      await setData([...datas,{...formData,id:datas.length}]);
   }
   setFormData({title:"",body:""});
   setLoading(false)
   } catch (error) {
    console.error(error.message);
    console.error(error.status);
   }
  }


  let submitData = (e)=>{
    e.preventDefault();
     console.log("handel")
    if(e.nativeEvent.submitter.value==="Edit"){
      
      updatedataApi();
      
    }else if(e.nativeEvent.submitter.value ==="Add"){
     
      createNewDataApi();
    }



  }



  return (
    <div className="container-md w-1/2 mx-auto m-8 px-24 border pb-2 rounded-2xl bg-green-800 ">
      <form onSubmit={submitData} >
        <label htmlFor="title">title: </label>
        <input
          value={formData.title}
         onChange={writeData}
          type="text"
          name="title"
          id="title"
          className="m-3 p-3 rounded-2xl bg-amber-100 border border-black w-full"
        />
        <label htmlFor="news">news: </label>
        <input
          value={formData.body}
          onChange={writeData}
          type="text"
          name="body"
          id="news"
          className="m-3 p-3 rounded-2xl mt-5 bg-amber-100 border border-black w-full"
        />
        <button className='bg-blue-400  rounded-md p-1 hover:bg-blue-300 ' value={isEmpty?"Add":"Edit"}>{isEmpty?"Add":"Edit"}</button>
      </form>
    </div>
  );
}

export default Form;
