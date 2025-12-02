const express = require('express');
const {Router} = require('./routes/route1.js')

const app = express();


app.use(express.json())
app.use(Router)


app.listen(3000 , () => {
    console.log('App is up and running on port 3000')
})