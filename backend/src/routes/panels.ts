import { Router, Request, Response } from 'express'
import 'express-async-errors'

const router = Router()

router.post('/', async (req: Request, res: Response) => {
  res.status(201).json({ status: 'success', data: { id: '1', sceneDescription: req.body.sceneDescription } })
})

router.get('/:id', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { id: req.params.id, sceneDescription: 'Scene' } })
})

router.put('/:id', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { id: req.params.id } })
})

router.delete('/:id', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { id: req.params.id } })
})

router.post('/:id/generate', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { id: req.params.id, imageUrl: '#', message: 'Image generated' } })
})

export default router