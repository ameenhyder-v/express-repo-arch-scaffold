import { randomUUID } from 'crypto';
import IBaseRepository from '../interfaces/base-repository.interface';

/**
 * Generic in-memory repository base.
 * Replace with a database-backed implementation when you add persistence.
 */
export default class BaseRepository<
  T extends { id: string; createdAt: Date },
> implements IBaseRepository<T> {
  protected readonly store = new Map<string, T>();

  async findById(id: string): Promise<T | null> {
    return this.store.get(id) ?? null;
  }

  async findAll(): Promise<T[]> {
    return Array.from(this.store.values());
  }

  async create(data: Omit<T, 'id' | 'createdAt'>): Promise<T> {
    const entity = {
      ...data,
      id: randomUUID(),
      createdAt: new Date(),
    } as T;
    this.store.set(entity.id, entity);
    return entity;
  }

  async update(id: string, data: Partial<Omit<T, 'id' | 'createdAt'>>): Promise<T | null> {
    const existing = this.store.get(id);
    if (!existing) return null;

    const updated = { ...existing, ...data } as T;
    this.store.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.store.delete(id);
  }
}
