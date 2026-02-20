import mongoose from 'mongoose'

const productSchema = mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  precio: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
})

const ProductsModel = mongoose.model('products', productSchema)

export default ProductsModel
