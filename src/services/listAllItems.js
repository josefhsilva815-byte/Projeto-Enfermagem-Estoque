import DB from "../database/configDB.js";
import { listAllTables } from "./listAllTables.js";

async function listAllItems() {
    try {
        const cupboardTables = await listAllTables();

        const tablePromises = cupboardTables.map(table => {
            return DB(table).select("*") // Retorna a função de busca geral em cada tabela
        });

        const tablesItems = await Promise.all(tablePromises); // Espera todas as buscas serem finalizadas e retorna o resultado de cada uma 
        return tablesItems.flat();
    } catch (error) {
        throw new Error({ message: "ALL ITEMS", error })
    }
}

export { listAllItems }