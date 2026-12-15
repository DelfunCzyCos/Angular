import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { Weather, WeatherData } from '../weather';

@Component({
  selector: 'app-details',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatDividerModule, MatIconModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  private route = inject(ActivatedRoute);
  private weatherService = inject(Weather);

  weatherDetails: WeatherData | undefined;
  locationId: number = 0;

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.locationId = Number(idParam);
        this.weatherDetails = this.weatherService.getWeatherById(this.locationId);
      }
    });
  }
}
