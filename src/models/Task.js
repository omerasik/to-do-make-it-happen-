import { Model } from "objection";
import Knex from "../lib/Knex.js";
import Category from "./Category.js";
import User from "./User.js";

Model.knex(Knex);

class Task extends Model {
  static get tableName() {
    return "tasks";
  }

  static get relationMappings() {
    return {
      category: {
        relation: Model.BelongsToOneRelation,
        modelClass: Category,
        join: {
          from: "tasks.category_id",
          to: "categories.id",
        },
      },
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: "tasks.user_id",
          to: "users.id",
        },
      },
    };
  }
}

export default Task;
