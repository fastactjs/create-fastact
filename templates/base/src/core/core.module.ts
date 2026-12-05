import { type Provider, createToken } from '@fastact/core';

class ExampleService {}

export const diTokens = {
  ExampleService: createToken<ExampleService>('ExampleService'),
};

export async function createContainerModule(): Promise<Provider[]> {
  return [
    {
      provide: diTokens.ExampleService,
      useClass: ExampleService,
    },
  ];
}
