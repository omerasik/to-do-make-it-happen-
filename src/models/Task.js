import { Model } from "objection";
import Knex from "../lib/Knex.js";
import Category from "./Category.js";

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
    };
  }
}

export default Task;
