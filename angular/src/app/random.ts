import { Service } from '@angular/core';

@Service()
export class Random {
    losowanie(max: number): number {
    return Math.floor(Math.random() * max) + 1;
  }
}
