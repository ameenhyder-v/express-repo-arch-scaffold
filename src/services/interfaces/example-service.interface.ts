import { ExampleDto } from '../../dto/example.dto';

export default interface IExampleService {
  getExample(): Promise<ExampleDto>;
}
