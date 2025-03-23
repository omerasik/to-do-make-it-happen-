import { Model } from "objection";
import Knex from "../lib/Knex.js";

Model.knex(Knex);

class Role extends Model {
  static get tableName() {
    return "roles";
  }

  static get relationMappings() {
    return {
      users: {
        relation: Model.HasManyRelation,
        modelClass: "./User.js",
        join: {
          from: "roles.id",
          to: "users.role_id",
        },
      },
    };
  }
}

export default Role;