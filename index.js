import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const app = express()
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(express.static(__dirname))

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'edit distance.html'))
})

function editDistance(a, b) {
  const n = a.length
  const m = b.length
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(-1))

  function sol(i, j) {
    if (j === 0) return i
    if (i === 0) return j
    if (dp[i][j] !== -1) return dp[i][j]

    if (a.charAt(i - 1) !== b.charAt(j - 1)) {
      const ins = 1 + sol(i, j - 1)
      const remo = 1 + sol(i - 1, j)
      const repla = 1 + sol(i - 1, j - 1)
      dp[i][j] = Math.min(Math.min(ins, remo), repla)
      return dp[i][j]
    }
    dp[i][j] = sol(i - 1, j - 1)
    return dp[i][j]
  }

  return sol(n, m)
}

app.post('/compare', (req, res) => {
  const str1 = String(req.body.str1 ?? '')
  const str2 = String(req.body.str2 ?? '')
  const distance = editDistance(str1, str2)
  res.json({ str1, str2, distance })
})
let PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server is running on http://localhost:3000')
})