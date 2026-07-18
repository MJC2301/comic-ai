import { Router, Request, Response } from 'express'
import 'express-async-errors'

const router = Router()

router.post('/', async (req: Request, res: Response) => {
  const { title, description } = req.body
  res.status(201).json({ status: 'success', data: { id: '1', title, description, pages: [] } })
})

router.get('/', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { comics: [] } })
})

router.get('/:id', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { id: req.params.id, title: 'Comic', pages: [] } })
})

router.put('/:id', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { id: req.params.id } })
})

router.delete('/:id', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { id: req.params.id } })
})

router.post('/:id/publish', async (req: Request, res: Response) => {
  res.json({ status: 'success', data: { id: req.params.id, status: 'published' } })
})

router.post('/:id/pages', async (req: Request, res: Response) => {
  res.status(201).json({ status: 'success', data: { id: '1', pageNumber: 1 } })
})

export default router