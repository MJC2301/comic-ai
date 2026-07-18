import { Router, Request, Response } from 'express'
import 'express-async-errors'

const router = Router()

router.post('/', async (req: Request, res: Response) => {
  const { name, description } = req.body
  res.status(201).json({ status: 'success', data: { id: '1', name, description, imageUrl: '#' } })
})

router.get('/', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { characters: [] } })
})

router.get('/:id', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { id: req.params.id, name: 'Character' } })
})

router.put('/:id', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { id: req.params.id } })
})

router.delete('/:id', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { id: req.params.id } })
})

export default router