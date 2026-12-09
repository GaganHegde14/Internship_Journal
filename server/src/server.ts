import app from './app.js'

const host = '127.0.0.1'
const port = 3001

app.listen(port, host, () => {
  console.log(`API running at http://${host}:${port}`)
})
