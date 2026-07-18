import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import 'express-async-errors'
import { errorHandler } from './middleware/errorHandler'
import characterRoutes from './routes/characters'
import comicRoutes from './routes/comics'
import panelRoutes from './routes/panels'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000' }))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))
app.use('/uploads', express.static('./uploads'))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() })
})

app.use('/api/characters', characterRoutes)
app.use('/api/comics', comicRoutes)
app.use('/api/panels', panelRoutes)

app.use((req, res) => {
  res.status(404).json({ status: 'error', message: 'Route not found' })
})

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`🚀 Comic AI Backend running on http://localhost:${PORT}`)
})