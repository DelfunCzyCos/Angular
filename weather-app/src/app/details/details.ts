import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Weather, WeatherData } from '../weather';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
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
