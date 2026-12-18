import DB from "../database/configDB.js";
import { formatDate, today } from "../services/configTime.js";
import randomID from "../services/randomID.js";
import InstructorsRepository from "./InstructorsRepository.js";

class CupboardRepository {
    constructor(table) {
        this.table = table
    }
    // POST
    async createItem({
        instrutor_id,
        nome,
        quantidade,
        descricao,
        categoria,
        data_fabricacao,
        data_validade
    }) {
        try {
            if (!(instrutor_id && nome && data_fabricacao && data_validade)) throw new Error('Algum valor está vazio!');
            if (Number(quantidade) <= 0) throw new Error('Quantidade não pode ser menor ou igual a zero!');

            const instrutor = await new InstructorsRepository().searchById(instrutor_id);
            if (!instrutor) throw new Error('Instrutor não cadastrado no sistema!');


            const itemID = await randomID();
            const newItem = await DB(this.table).insert({
                id: itemID,
                instrutor_id,
                nome,
                quantidade,
                descricao: descricao.trim(),
                categoria,
                data_fabricacao: formatDate(data_fabricacao),
                data_validade: formatDate(data_validade),
                armario: this.table
            });

            return newItem;
        } catch (error) {
            throw new Error(error);
        }
    }

    // GET
    async listAll() {
        try {
            return await DB(this.table)
                .join('instrutores', `${this.table}.instrutor_id`, '=', 'instrutores.id')
                .select(
                    { id: `${this.table}.id` },
                    { instrutor: 'instrutores.nome' },
                    { nome: `${this.table}.nome` },
                    { quantidade: `${this.table}.quantidade` },
                    { descricao: `${this.table}.descricao` },
                    { categoria: `${this.table}.categoria` },
                    { data_fabricacao: `${this.table}.data_fabricacao` },
                    { data_validade: `${this.table}.data_validade` }
                );
        } catch (error) {
            throw new Error(error);
        }
    }
    async listByQuantidadeDesc() {
        try {
            return DB(this.table).orderBy('quantidade', 'desc');
        } catch (error) {
            throw new Error(error);
        }
    }
    async listByQuantidadeAsc() {
        try {
            return DB(this.table).orderBy('quantidade', 'asc');
        } catch (error) {
            throw new Error(error);
        }
    }
    async listById(id) {
        try {
            const item = await DB(this.table).where({ id }).first();
            if (!item) throw new Error('Item não encontrado nesse armário!');
            return item;
        } catch (error) {
            throw new Error(error);
        }
    }
    async listByName(nome) {
        try {
            return await DB(this.table).where('nome', 'like', `${nome}%`);
        } catch (error) {
            throw new Error(error);
        }
    }
    async listByCategory(categoria) {
        try {
            return await DB(this.table).where({ categoria });
        } catch (error) {
            throw new Error(error);
        }
    }
    async listExpired() {
        try {
            return await DB(this.table).where('data_validade', '<', new Date().toLocaleDateString());
        } catch (error) {
            throw new Error(error);
        }
    }
    async listByInstrutorId(instrutor_id) {
        try {
            const instrutor = await new InstructorsRepository().searchById(instrutor_id);
            if (!instrutor) throw new Error("Instrutor não cadastrado no sistema!");
            return await DB(this.table).where({ instrutor_id });
        } catch (error) {
            throw new Error(error);
        }
    }

    // UPDATE
    async updateItem(id, data) {
        try {
            const item = await DB(this.table).where({ id }).first();
            if (!item) throw new Error('Item não encontrado!');
            if (!Number.isInteger(data.quantidade) || Number(data.quantidade) < 0) {
                throw new Error('Quantidade não pode ser um número menor ou igual a zero!');
            }


            const newItem = {
                instrutor_id: item.instrutor_id,
                nome: item.nome,
                quantidade: data.quantidade ?? item.quantidade,
                descricao: data.descricao ?? item.descricao,
                categoria: item.categoria,
                data_fabricacao: item.data_fabricacao,
                data_validade: formatDate(data.data_validade) ?? item.data_validade,
                armario: item.armario,
                updated_at: today()
            }
            return await DB(this.table).where({ id }).update(newItem)
        } catch (error) {
            throw new Error(error);
        }
    }

    // DELETE
    async deleteItem(id) {
        try {
            const item = await DB(this.table).where({ id }).first();
            if (!item) throw new Error('Item não encontrado!');
            return await DB(this.table).where({ id }).delete();
        } catch (error) {
            throw new Error(error);
        }
    }
}

export default CupboardRepository;

console.log(Number.isInteger(0), Number.isInteger('a'), Number('a') <= 0)