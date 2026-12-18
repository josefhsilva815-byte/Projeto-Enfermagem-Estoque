import DB from "../database/configDB.js";

async function listAllTables() {
    const tables = (await DB('sqlite_master') // Busca todas as tabela
        .whereLike('name', 'armario%') // Seleciona só as que tem armario no nome
        .select('name'))
        .map(t => t.name); // Pega só o nome da tabela

    return tables
}

export { listAllTables }