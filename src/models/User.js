import { Model } from "objection";
import Knex from "../lib/Knex.js";


Model.knex(Knex);

class User extends Model {
  static get tableName() {
    return "users";
  }

}

export default User;