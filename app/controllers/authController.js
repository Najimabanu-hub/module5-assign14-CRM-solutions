import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export async function register(req, res, next) {
  try {
    const { username, password, role } = req.body
    const exists = await User.findOne({ username })
    if (exists) return res.status(409).json({ error: 'Username already exists' })
    const passwordHash = await bcrypt.hash(password, 10)
    const user = await User.create({ username, passwordHash, role })
    res.status(201).json({ id: user._id, username: user.username })
  } catch (e) { next(e) }
}

export async function login(req, res, next) {
  try {
    const { username, password } = req.body
    const user = await User.findOne({ username })
    if (!user) return res.status(401).json({ error: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.passwordHash)
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.json({ token })
  } catch (e) { next(e) }
}
