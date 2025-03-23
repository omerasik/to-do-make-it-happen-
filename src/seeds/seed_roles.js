const tableName = "roles";

export async function seed(knex) {
  await knex(tableName).del();
  
  await knex(tableName).insert([
    { name: "Admin" },
    { name: "Member" },
  ]);
}