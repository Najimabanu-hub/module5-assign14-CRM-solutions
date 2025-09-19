import Customer from '../models/Customer.js'

export async function getCustomers(req, res, next) {
  try { res.json(await Customer.find()) } catch (e) { next(e) }
}
export async function addCustomer(req, res, next) {
  try { res.status(201).json(await Customer.create(req.body)) } catch (e) { next(e) }
}
export async function updateCustomer(req, res, next) {
  try {
    const c = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!c) return res.status(404).json({ error: 'Not found' })
    res.json(c)
  } catch (e) { next(e) }
}
export async function deleteCustomer(req, res, next) {
  try {
    const c = await Customer.findByIdAndDelete(req.params.id)
    if (!c) return res.status(404).json({ error: 'Not found' })
    res.json({ message: 'Deleted', c })
  } catch (e) { next(e) }
}
