import { injectable } from 'inversify';
import { IExample } from '../../entities/example.entity';
import IExampleRepository from '../interfaces/example-repository.interface';
import BaseRepository from './base-repository';

@injectable()
export default class ExampleRepository
  extends BaseRepository<IExample>
  implements IExampleRepository
{
  constructor() {
    super();
    this.seedDefault();
  }

  async findDefault(): Promise<IExample | null> {
    const items = await this.findAll();
    return items[0] ?? null;
  }

  private seedDefault(): void {
    const example: IExample = {
      id: 'scaffold-default',
      name: 'THE_Backend',
      description:
        'Repository-based Node.js backend scaffold. Replace this in-memory repository with your database implementation.',
      createdAt: new Date(),
    };
    this.store.set(example.id, example);
  }
}
