import Typography from '@mui/material/Typography'
import React, { useEffect } from 'react'
import FloatingActionButtons from '../components/FloatButton'
import Box from '@mui/material/Box'
import DenseTable from '../components/DenseTable'
import {useState} from'react'
import axios from 'axios'
import {toast} from 'react-toastify'
import Table from '@mui/material/Table'
import {host} from '../components/Api'

export default function View() {
  const [expense,setExpense]=useState([]);
  const fetcheData=async()=>{
    try {
      const res=await axios.get(`${host}/View`)
      if(res.data.success){
        setExpense(res.data.data)
      }
      // console.log(res)
      
    } catch (error) {
      console.log(error)
      toast.error(res.data.message)
      
    }}
    console.log("this is data",expense)
  useEffect(()=>{
    fetcheData();

  },[])
  return (
    <div> 
        <Typography sx={{textAlign:'center',fontWeight:'bold'}}>
            Expense Tracker
                
        </Typography>
        <Box>
        
          <DenseTable  fdata={expense}/>
         <FloatingActionButtons/>
        </Box>
    </div>
  )
}
