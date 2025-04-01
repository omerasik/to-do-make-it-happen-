import { Model } from "objection";
import Knex from "../lib/Knex.js";
import Task from "./Task.js";
import User from "./User.js";

Model.knex(Knex);

class Category extends Model {
  static get tableName() {
    return "categories";
  }

  static get relationMappings() {
    return {
      tasks: {
        relation: Model.HasManyRelation,
        modelClass: Task,
        join: {
          from: "categories.id",
          to: "tasks.category_id",
        },
      },
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: "categories.user_id",
          to: "users.id",
        },
      },
    };
  }
}

export default Category;
