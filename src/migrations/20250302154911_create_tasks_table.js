const tableName = "tasks";

export function up(knex) {
  return knex.schema.createTable(tableName, function (table) {
    table.increments("id").primary();
    table.string("name").notNullable();
    table.boolean("done").defaultTo(false);
    table.integer("category_id").unsigned().references("id").inTable("categories");
    table.integer("user_id")
         .unsigned()
         .references("id")
         .inTable("users")
         .onDelete("CASCADE");
    table.timestamps(true, true);
  });
}

export function down(knex) {
  return knex.schema.dropTable(tableName);
}
