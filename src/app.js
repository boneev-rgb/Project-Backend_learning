import express from 'express'
import cors from 'cors'
import { parseCookie } from 'cookie'

const app = express()

//configuration of cors

app.use((cors({
    origin: process.env.CORS_ORIGIN,
    credentials:true

})))

app.use(express.json({limit: "16kb"}))//it is accepting json max size 16kb it dependss
//url encoder like space ko + ya %20 convert
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(express.static("public"))//public that we have created in main directory
app.use(parseCookie())

//middle ware is like checking if the user is logged in or not
export {app}