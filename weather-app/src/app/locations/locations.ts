import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Weather, WeatherData } from '../weather';

@Component({
  selector: 'app-locations',
  imports: [RouterLink],
  templateUrl: './locations.html',
  styleUrl: './locations.css',
})
export class Locations implements OnInit {
  private weatherService = inject(Weather);

  locations: WeatherData[] = [];

  ngOnInit(): void {
    this.locations = this.weatherService.getLocations();
  }
}
