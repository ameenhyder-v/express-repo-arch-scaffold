import { IExample } from '../entities/example.entity';
import { ExampleDto } from '../dto/example.dto';

export class ExampleMapper {
  static toDto(entity: IExample): ExampleDto {
    return {
      id: entity.id,
      name: entity.name,
      description: entity.description,
      createdAt: entity.createdAt,
    };
  }
}
