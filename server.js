import Fastify from "fastify";
import cors from "@fastify/cors";
import cupboardOneRoutes from "./src/routes/cupboardOneRoutes.js";
import cupboardTwoRoutes from "./src/routes/cupboardTwoRoutes.js";
import instructorsRoutes from "./src/routes/instructorsRoutes.js";
import materialsUsedRoutes from "./src/routes/materialsUsedRoutes.js";
import { listAllItems } from "./src/services/listAllItems.js";
import { listAllTables } from "./src/services/listAllTables.js";

/**
 * @type {import('fastify').FastifyInstance} Instância do Fastify
 */


const fastify = Fastify({
    logger: true
});

fastify.register(cors, {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
});

fastify.register(cupboardOneRoutes);
fastify.register(cupboardTwoRoutes);
fastify.register(instructorsRoutes);
fastify.register(materialsUsedRoutes);



fastify.get("/tables", async (req, reply) => {
    try {
        const allTables = await listAllTables();
        reply.code(200).send(allTables);
    } catch (error) {
        reply.code(400).send({ messsage: "GET ALL TABLES", error: error.message })
    }
})

fastify.get("/items", async (req, reply) => {
    try {
        const allItems = await listAllItems();
        reply.code(200).send(allItems);
    } catch (error) {
        reply.code(400).send({ message: "ALL ITEMS", error: error.message })
    }
})


fastify.listen({ port: 3000, host: "0.0.0.0" }, (err, address) => {
    if (err) {
        fastify.log.error(err)
        process.exit(1)
    }
    console.log(`Servidor operando no endereço ${address}`);
});