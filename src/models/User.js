import { Model } from "objection";
import Knex from "../lib/Knex.js";
import Role from "./Role.js";

Model.knex(Knex);

class User extends Model {
  static get tableName() {
    return "users";
  }

  static get relationMappings() {
    return {
      role: {
        relation: Model.BelongsToOneRelation,
        modelClass: Role,
        join: {
          from: "users.role_id",
          to: "roles.id",
        },
      },
    };
  }
}

export default User;