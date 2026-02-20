import jwt from 'jsonwebtoken'

export const PRIVATE_KEY = "firmasecretajwt"

export const generateToken = (user) => {
  return jwt.sign(
    {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      age: user.age,
      role: user.role,
      cart: user.cart,
      id: user.id || user._id
    },
    PRIVATE_KEY,
    { expiresIn: '24h' }
  )
}
