import { Router } from 'express'
import {
  getCartById,
  addProductToCart,
  removeProductFromCart,
  updateProductQty,
  removeAllProducts,
  finishPurchase,
  createCart,
} from '../controllers/cart-controller.js'

const cartRouter = Router()

cartRouter.get('/:cid', getCartById)
cartRouter.post('/:cid/product/:pid', addProductToCart)
cartRouter.delete('/:cid/product/:pid', removeProductFromCart)
cartRouter.put('/:cid/product/:pid', updateProductQty)
cartRouter.delete('/:cid', removeAllProducts)
cartRouter.post('/:cid/purchase', finishPurchase)
cartRouter.post('/', createCart)

export default cartRouter
