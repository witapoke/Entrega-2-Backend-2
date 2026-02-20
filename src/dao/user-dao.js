import MongoDao from '../dao/mongo-dao.js'
import UserModel from '../dao/models/userModel.js'
export default class UserDao extends MongoDao {
  constructor(model) {
    super(model)
  }

  async getUserByEmail(email) {
    return await this.model.findOne({ email }).populate('cart').lean()
  }
}

export const userDao = new UserDao(UserModel)
