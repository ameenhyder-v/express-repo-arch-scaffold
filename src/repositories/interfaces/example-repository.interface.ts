import IBaseRepository from './base-repository.interface';
import { IExample } from '../../entities/example.entity';

export default interface IExampleRepository extends IBaseRepository<IExample> {
  findDefault(): Promise<IExample | null>;
}
