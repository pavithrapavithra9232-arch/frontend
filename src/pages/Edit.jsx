import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import React, { useEffect, useState } from 'react'
import { data, useNavigate, useParams } from 'react-router-dom'
import {host} from '../components/api/'
import { toast } from 'react-toastify'
import axios from 'axios'
export default function Add() {
    const navigate=useNavigate()
    const {id}=useParams()
    const [formData,setFormData]=useState({
      title:'',
      amount:'',
      category:''
    })
    useEffect(()=>{
    const singleData=async()=>{
      try {
        
        const res =await axios.get(`${host}/singleView/${id}`)
        if(res.data.success){
          setFormData(res.data.data)
        }
      } catch (error) {
        console.log(error)
        
      }
    }
  
    singleData();
},[])
    
    const handlleSubmit=async()=>{
      try {
        
        const res=await axios.put(`${host}/update/${id}`,formData)
        if(res.data.success){
          toast.success(res.data.message)
      }
          navigate("/")
        // console.log((res))

    }catch (error) {
        console.log(error)
        
        
      }

    };
  return (
    <div>
        <Box>
            <Typography>Edit my Expense</Typography>

        </Box>
        <Box>
            <Paper>
                <TextField  id="outlined-basic" label="Expense Title" variant="outlined" fullWidth sx={{mb:2}} 
                onChange={(e)=>setFormData({...formData,title:e.target.value})}
                value={formData.title}/>
                
                <TextField type="number" id="outlined-basic" label="Amount" variant="outlined" fullWidth sx={{mb:2}} 
                onChange={(e)=>setFormData({...formData,amount:e.target.value})}
                value={formData.amount}/>
                <FormControl fullWidth sx={{mb:2}} >
  <InputLabel id="demo-simple-select-label" >category</InputLabel>
  <Select
    labelId="demo-simple-select-label" 
    id="demo-simple-select"
    
    label="category"
    onChange={(e)=>setFormData({...formData,category:e.target.value})}
                value={formData.category}
    
  >
    <MenuItem value="food">Food</MenuItem>
    <MenuItem value="transport">transport</MenuItem>
    <MenuItem value="other">other</MenuItem>
  </Select>
</FormControl>
<Button variant="contained" fullWidth sx={{mb:2}} onClick={handlleSubmit}>submit</Button>
<Button variant="contained" fullWidth sx={{mb:2}} onClick={()=>navigate('/')}>Return to Expense</Button>

            </Paper>
        </Box>
    </div>
  )
}
