import { inject, injectable } from 'inversify';
import { NotFoundError } from '../../common/errors';
import { EXAMPLE_ERROR_MESSAGES } from '../../constants/messages';
import { ExampleDto } from '../../dto/example.dto';
import { ExampleMapper } from '../../mappers/example.mapper';
import type IExampleRepository from '../../repositories/interfaces/example-repository.interface';
import TYPES from '../../constants/types';
import IExampleService from '../interfaces/example-service.interface';

@injectable()
export default class ExampleService implements IExampleService {
  constructor(
    @inject(TYPES.IExampleRepository) private readonly exampleRepository: IExampleRepository
  ) {}

  async getExample(): Promise<ExampleDto> {
    const example = await this.exampleRepository.findDefault();
    if (!example) {
      throw new NotFoundError(EXAMPLE_ERROR_MESSAGES.NOT_FOUND);
    }
    return ExampleMapper.toDto(example);
  }
}
