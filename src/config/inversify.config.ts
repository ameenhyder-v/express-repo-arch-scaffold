import { Container } from 'inversify';
import TYPES from '../constants/types';
import ExampleRepository from '../repositories/implementations/example-repository';
import IExampleRepository from '../repositories/interfaces/example-repository.interface';
import ExampleService from '../services/implementations/example-service';
import IExampleService from '../services/interfaces/example-service.interface';
import ExampleController from '../controllers/implementations/example-controller';
import IExampleController from '../controllers/interfaces/example-controller.interface';
import HealthService from '../services/implementations/health-service';
import IHealthService from '../services/interfaces/health-service.interface';
import HealthController from '../controllers/implementations/health-controller';
import IHealthController from '../controllers/interfaces/health-controller.interface';

const container = new Container();

container.bind<IExampleRepository>(TYPES.IExampleRepository).to(ExampleRepository);
container.bind<IExampleService>(TYPES.IExampleService).to(ExampleService);
container.bind<IExampleController>(TYPES.IExampleController).to(ExampleController);

container.bind<IHealthService>(TYPES.IHealthService).to(HealthService);
container.bind<IHealthController>(TYPES.IHealthController).to(HealthController);

export default container;
