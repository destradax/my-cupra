import type { Document } from '@/types';
import { Asset } from 'expo-asset';

export const DEFAULT_DOCUMENTS: Document[] = [
  {
    id: 'vehicle-registration',
    title: 'Vehicle Registration',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'insurance-certificate',
    title: 'Insurance Certificate',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'service-history',
    title: 'Service History',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'warranty-card',
    title: 'Warranty Card',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'owners-manual',
    title: "Owner's Manual",
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'mot-certificate',
    title: 'MOT Certificate',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'road-tax',
    title: 'Road Tax',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'breakdown-cover',
    title: 'Breakdown Cover',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'finance-agreement',
    title: 'Finance Agreement',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'inspection-report',
    title: 'Inspection Report',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'hello-world-1',
    title: 'Hello World 1',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'hello-world-2',
    title: 'Hello World 2',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'hello-world-3',
    title: 'Hello World 3',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'hello-world-4',
    title: 'Hello World 4',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  },
  {
    id: 'hello-world-5',
    title: 'Hello World 5',
    uri: Asset.fromModule(require('../assets/hello_world.pdf')).uri
  }
];
