import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsOrder } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(@InjectRepository(Product) private products: Repository<Product>) {}

  private toDto(p: Product) {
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

  async list(q: any) {
    const page = q.page ?? 1;
    const limit = q.limit ?? 12;
    const skip = (page - 1) * limit;
    const order: FindOptionsOrder<Product> = { [q.sortBy ?? 'createdAt']: (q.sortOrder ?? 'DESC').toLowerCase() as any };
    const [items, total] = await this.products.findAndCount({ skip, take: limit, order });
    const totalPages = Math.max(1, Math.ceil(total / limit));
    return {
      data: items.map((p) => this.toDto(p)),
      pagination: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
    };
  }

  async search(term: string) {
    const items = await this.products
      .createQueryBuilder('p')
      .where('p.name ILIKE :q OR p.description ILIKE :q', { q: `%${term}%` })
      .limit(20)
      .getMany();
    return items.map((p) => this.toDto(p));
  }

  async get(id: number) {
    const p = await this.products.findOne({ where: { id } });
    if (!p) throw new NotFoundException('Product not found');
    return this.toDto(p);
  }

  async create(dto: CreateProductDto, ownerId: number) {
    const created = await this.products.save(
      this.products.create({
        ownerId,
        name: dto.name,
        description: dto.description,
        quantity: dto.quantity,
        // store as string for decimal column
        price: String(dto.price),
      }),
    );
    return this.toDto(created);
  }

  async update(id: number, dto: UpdateProductDto) {
    await this.get(id);
    await this.products.update({ id }, dto as any);
    const updated = await this.products.findOneBy({ id });
    return this.toDto(updated!);
  }

  async remove(id: number) {
    await this.get(id);
    await this.products.delete({ id });
  }
}

