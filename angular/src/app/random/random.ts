import { Component, Input, inject } from '@angular/core';
import { Random as RandomService} from '../random';

@Component({
  imports: [],
  selector: 'app-random',
  styleUrl: './random.css',
  templateUrl: './random.html',
})
export class Random { 
  private randomService = inject(RandomService);

  @Input() max: number = 10;
  liczba: number | null = null;
  
  rng(): void {
    this.liczba = this.randomService.losowanie(this.max);
  }
}
