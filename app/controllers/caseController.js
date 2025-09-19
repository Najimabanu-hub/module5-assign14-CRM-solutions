import Case from '../models/Case.js'

export async function getCases(req, res, next) {
  try { res.json(await Case.find().populate('customer assignedTo')) } catch (e) { next(e) }
}
export async function addCase(req, res, next) {
  try { res.status(201).json(await Case.create(req.body)) } catch (e) { next(e) }
}
export async function updateCase(req, res, next) {
  try {
    const c = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!c) return res.status(404).json({ error: 'Not found' })
    res.json(c)
  } catch (e) { next(e) }
}
export async function deleteCase(req, res, next) {
  try {
    const c = await Case.findByIdAndDelete(req.params.id)
    if (!c) return res.status(404).json({ error: 'Not found' })
    res.json({ message: 'Deleted', c })
  } catch (e) { next(e) }
}
