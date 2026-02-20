import passport from 'passport'

export const publicRoute = (req, res, next) => {
  if (req.signedCookies.currentUser) {
    return res.redirect('/profile')
  }
  next()
}

export const passportAuth = (strategy) => {
  return async (req, res, next) => {
    passport.authenticate(strategy, { session: false }, (err, user, info) => {
      if (err) return next(err)
      if (!user) {
        return res.status(401).json({
          status: 'error',
          error: 'Acceso denegado. Token requerido'
        })
      }
      req.user = user
      next()
    })(req, res, next)
  }
}
