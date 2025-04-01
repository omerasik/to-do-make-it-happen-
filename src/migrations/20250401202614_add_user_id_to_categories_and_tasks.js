
export async function up(knex) {
    await knex.schema.table("categories", (table) => {
      table.integer("user_id")
           .unsigned()
           .references("id")
           .inTable("users")
           .onDelete("CASCADE");
    });
    await knex.schema.table("tasks", (table) => {
      table.integer("user_id")
           .unsigned()
           .references("id")
           .inTable("users")
           .onDelete("CASCADE");
    });
  }
  
  export async function down(knex) {
    await knex.schema.table("tasks", (table) => {
      table.dropColumn("user_id");
    });
  
    await knex.schema.table("categories", (table) => {
      table.dropColumn("user_id");
    });
  } 