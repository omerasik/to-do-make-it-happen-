const tableName = "tasks";

export async function seed(knex) {

  await knex(tableName).del();

  await knex(tableName).insert([
    { name: "Finish PGM-3 assignment", done: false, category_id: 1 },
    { name: "Buy groceries", done: false, category_id: 2 },
    { name: "Study for exam", done: true, category_id: 3 },
    { name: "Clean the house", done: false, category_id: 4 },
  ]);
}
