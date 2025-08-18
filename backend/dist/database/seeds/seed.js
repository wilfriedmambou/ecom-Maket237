"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const data_source_1 = require("../data-source");
const user_entity_1 = require("../../users/user.entity");
const product_entity_1 = require("../../products/product.entity");
const message_entity_1 = require("../../chat/message.entity");
const role_enum_1 = require("../../auth/role.enum");
const bcrypt = __importStar(require("bcrypt"));
async function main() {
    const ds = await data_source_1.AppDataSource.initialize();
    const users = ds.getRepository(user_entity_1.User);
    const products = ds.getRepository(product_entity_1.Product);
    const messages = ds.getRepository(message_entity_1.Message);
    const admin = await users.save(users.create({
        name: 'Admin',
        email: 'admin@ecom.local',
        passwordHash: await bcrypt.hash('admin123', 12),
        role: role_enum_1.Role.ADMIN,
    }));
    const user = await users.save(users.create({
        name: 'User',
        email: 'user@ecom.local',
        passwordHash: await bcrypt.hash('user12345', 12),
        role: role_enum_1.Role.USER,
    }));
    await products.save(Array.from({ length: 12 }).map((_, i) => products.create({
        name: `Produit ${i + 1}`,
        description: `Description du produit ${i + 1}`,
        quantity: Math.floor(Math.random() * 50),
        price: (Math.random() * 50 + 10).toFixed(2),
        ownerId: admin.id,
    })));
    await messages.save([
        messages.create({ content: 'Bienvenue dans general', room: 'general', senderId: admin.id }),
        messages.create({ content: 'Hello !', room: 'general', senderId: user.id }),
    ]);
    await ds.destroy();
    console.log('Seed OK');
}
main();
//# sourceMappingURL=seed.js.map