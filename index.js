require('dotenv').config()
const express = require('express') //require module syntax
const app = express()
const port = 3000

app.get('/', (req, res) => { //request send from get request(var- request, response)
  res.send('Hello World!')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`) //listen the request on given port
})
