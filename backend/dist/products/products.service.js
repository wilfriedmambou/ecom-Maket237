"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("./product.entity");
let ProductsService = class ProductsService {
    constructor(products) {
        this.products = products;
    }
    toDto(p) {
        return {
            id: p.id,
            name: p.name,
            description: p.description,
            quantity: p.quantity,
            price: Number(p.price),
            createdAt: p.createdAt.toISOString(),
            updatedAt: p.updatedAt.toISOString(),
        };
    }
    async list(q) {
        const page = q.page ?? 1;
        const limit = q.limit ?? 12;
        const skip = (page - 1) * limit;
        const order = { [q.sortBy ?? 'createdAt']: (q.sortOrder ?? 'DESC').toLowerCase() };
        const [items, total] = await this.products.findAndCount({ skip, take: limit, order });
        const totalPages = Math.max(1, Math.ceil(total / limit));
        return {
            data: items.map((p) => this.toDto(p)),
            pagination: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
        };
    }
    async search(term) {
        const items = await this.products
            .createQueryBuilder('p')
            .where('p.name ILIKE :q OR p.description ILIKE :q', { q: `%${term}%` })
            .limit(20)
            .getMany();
        return items.map((p) => this.toDto(p));
    }
    async get(id) {
        const p = await this.products.findOne({ where: { id } });
        if (!p)
            throw new common_1.NotFoundException('Product not found');
        return this.toDto(p);
    }
    async create(dto, ownerId) {
        const created = await this.products.save(this.products.create({
            ownerId,
            name: dto.name,
            description: dto.description,
            quantity: dto.quantity,
            price: String(dto.price),
        }));
        return this.toDto(created);
    }
    async update(id, dto) {
        await this.get(id);
        await this.products.update({ id }, dto);
        const updated = await this.products.findOneBy({ id });
        return this.toDto(updated);
    }
    async remove(id) {
        await this.get(id);
        await this.products.delete({ id });
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProductsService);
//# sourceMappingURL=products.service.js.map