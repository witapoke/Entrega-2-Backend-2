import { cartServices } from '../services/index-services.js'

export const createCart = async (req, res) => {
  try {
    const newCart = await cartServices.create()
    res.status(201).json({ status: 'success', data: newCart })
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
}

export const getCartById = async (req, res) => {
  try {
    const { cid } = req.params
    const cart = await cartServices.getCartById(cid)

    if (!cart) {
      return res
        .status(404)
        .json({ status: 'error', message: 'Cart not found' })
    }

    res.json({ status: 'success', data: cart })
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
}

export const addProductToCart = async (req, res) => {
  try {
    const { cid, pid } = req.params
    const updatedCart = await cartServices.addProduct(cid, pid)
    res.json({ status: 'success', data: updatedCart })
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message })
  }
}

export const removeProductFromCart = async (req, res) => {
  try {
    const { cid, pid } = req.params
    const updatedCart = await cartServices.removeProduct(cid, pid)
    res.json({ status: 'success', data: updatedCart })
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message })
  }
}

export const updateProductQty = async (req, res) => {
  try {
    const { cid, pid } = req.params
    const { quantity } = req.body
    const updatedCart = await cartServices.updateProductQty(cid, pid, quantity)
    res.json({ status: 'success', data: updatedCart })
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message })
  }
}

export const removeAllProducts = async (req, res) => {
  try {
    const { cid } = req.params
    const updatedCart = await cartServices.removeAllProducts(cid)
    res.json({ status: 'success', data: updatedCart })
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message })
  }
}

export const finishPurchase = async (req, res) => {
  try {
    const { cid } = req.params

    // Si el email viene en el body: { "email": "usuario@ejemplo.com" }
    const { email } = req.body

    if (!email) {
      return res
        .status(400)
        .json({ status: 'error', message: 'Email is required' })
    }

    // Pasamos 'email' (que es un string), NO 'req.body' (que es un objeto)
    const result = await cartServices.purchase(cid, email)

    res.json({ status: 'success', data: result })
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message })
  }
}
