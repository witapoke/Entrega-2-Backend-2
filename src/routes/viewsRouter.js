import { passportAuth, publicRoute } from '../middlewares/auth.js'
import { Router } from 'express'

const viewsRouter = Router()

viewsRouter.get('/', publicRoute, (req, res) => {
  res.render('register')
})

viewsRouter.get('/login', publicRoute, (req, res) => {
  res.render('login')
})

viewsRouter.get('/profile', passportAuth('current'), (req, res) => {
  res.render('profile', { user: req.user })
})

export default viewsRouter
