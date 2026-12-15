import { Injectable } from '@angular/core';

export interface WeatherData {
  id: number;
  city: string;
  country: string;
  temperature: number;
}

@Injectable({
  providedIn: 'root',
})
export class Weather {
  private stubData: WeatherData[] = [
    { id: 1, city: 'Szczecin', country: 'PL', temperature: 2 },
    { id: 2, city: 'Police', country: 'PL', temperature: 3 },
    { id: 3, city: 'Madrid', country: 'ES', temperature: 6 },
  ];

  getLocations(): WeatherData[] {
    return this.stubData;
  }

  getWeatherById(id: number): WeatherData | undefined {
    return this.stubData.find((item) => item.id === id);
  }
}
