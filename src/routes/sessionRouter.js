import { Router } from 'express'
import passport from 'passport'
import { generateToken } from '../utils/generateToken.js'
import { passportAuth } from '../middlewares/auth.js'
import { userServices } from '../services/index-services.js'

const sessionRouter = Router()

sessionRouter.post('/register', (req, res, next) => {
  passport.authenticate('register', { session: false }, (err, user, info) => {
    if (err) return next(err)
    if (!user)
      return res.status(400).json({
        status: 'error',
        message: info.message || 'Ocurrió un error al registrarte',
      })

    const token = generateToken(user)

    res.cookie('currentUser', token, {
      httpOnly: true,
      signed: true,
      maxAge: 24 * 60 * 60 * 1000,
    })

    res.redirect('/profile')
  })(req, res, next)
})

sessionRouter.post('/login', (req, res, next) => {
  passport.authenticate('login', { session: false }, (err, user, info) => {
    if (err) return next(err)

    if (!user)
      return res.status(401).json({
        status: 'error',
        message: info.message || 'La autenticacion fallo',
      })

    const token = generateToken(user)

    res.cookie('currentUser', token, {
      httpOnly: true,
      signed: true,
      maxAge: 24 * 60 * 60 * 1000,
    })

    res.redirect('/profile')
  })(req, res, next)
})

sessionRouter.get('/logout', async (req, res) => {
  res.clearCookie('currentUser')

  res.redirect('/login')
})

sessionRouter.get('/current', passportAuth('current'), async (req, res) => {
  try {
    const currentUser = await userServices
      .getById(req.user.id)
      .select('-password')
      .lean()

    if (!currentUser)
      return res
        .status(404)
        .send({ status: 'error', error: 'Usuario no encontrado' })

    res.json({ status: 'Usuario logeado correctamente', data: currentUser })
  } catch (error) {
    res.status(500).send({ status: 'error', error: error.message })
  }
})

export default sessionRouter
