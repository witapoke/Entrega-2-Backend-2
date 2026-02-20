import BaseRepository from '../repository/base-repository.js'

export default class UserRepository extends BaseRepository {
  constructor(dao) {
    super(dao)
  }

  getByEmail = async (email) => {
    try {
      return await this.dao.getUserByEmail(email)
    } catch (error) {
      throw new Error(error.message)
    }
  }
}
