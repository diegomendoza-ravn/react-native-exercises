import { DataSource } from 'typeorm';

export const dataSource = new DataSource({
  type: 'react-native',
  location: 'default',
  database: '005',
  synchronize: true,
  logging: true,
  entities: [],
});

export const initializeDataSource = async () => {
  if (!dataSource.isInitialized) {
    await dataSource.initialize();
  }
};
