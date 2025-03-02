const tableName = "categories";

export async function seed(knex) {

  await knex(tableName).del();


  await knex(tableName).insert([
    { name: "Work" },
    { name: "Personal" },
    { name: "Shopping" },
    { name: "School" },
  ]);
}
