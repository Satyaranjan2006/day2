const express=require('express')


const app=express()//to create server instance

app.get('/',(req,res)=>{
    res.send('hello satya')
})

app.get('/about',(req,res)=>{
    res.send('this is about page')
})

app.listen(3000)//server start karna