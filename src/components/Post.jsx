import React, { useEffect, useState } from 'react'
import { deleteApi, getApi } from '../API/PostApi';
import Form from "./Form"

function post() {

    let [datas,setData] = useState([]);
    let [loading,setLoading] = useState(false);
    let [upadateData,setUpdateData] = useState({});

    let getApiData=async()=>{
        try {
            let res = await getApi()
            setData(res.data)
        // console.log(res.data);
        } catch (error) {
            console.error(error.message)
        }
    }


    useEffect(()=>{
       getApiData()
    },[])

    useEffect(()=>{
        console.log(datas);
    },[datas])


    let deleteApiData=async(id)=>{
     try {
        setLoading(true);
        let res = await deleteApi(id)
        if(res.status===200){
            
            let updatedData = datas.filter((data)=>{
                return data.id!==id;
            })
            setData(updatedData);
            setLoading(false);
        }
     } catch (error) {
        console.log(error.message)
        console.log(error.status)
     }
    }


    let editData = (post)=>{
        setUpdateData(post);
    }
     


  return (
  
 <div className=''>
     <Form setData={setData} datas={datas}  setLoading={setLoading}  upadateData={upadateData} setUpdateData={setUpdateData}/>
        <>
        {loading?<div className='text-center text-3xl font-bold'>loading...</div>:<div className='mx-5 flex flex-wrap justify-between ' >
        {datas.map((data,idx)=>{
            return <div key={idx} className='w-2xs border-1 m-2 mb-14 rounded-b-3xl rounded-r-3xl p-3 '>

                <h1 style={{color:"blue",textDecoration:"underline"}}>{idx+1}</h1>
                <br />
                <h1  ><span className='text-xl font-bold'>title :</span> {data.title}</h1>
                <br />
                <p><span className='text-xl font-bold'>news:</span>{data.body}</p>
                <div><button className='bg-blue-400  rounded-md p-1 hover:bg-blue-300 ' onClick={()=>{editData(data)}}>Edit</button>&nbsp;<button onClick={()=>{deleteApiData(data.id)}} className='bg-blue-400 m-4 rounded-md p-1 hover:bg-blue-300'>Delete</button></div>
            </div>
        })}
        </div>}
        </>
    </div>
  
  )
}

export default post;