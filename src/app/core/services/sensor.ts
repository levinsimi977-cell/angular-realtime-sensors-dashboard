import { Injectable, signal } from '@angular/core';
import { timer } from 'rxjs';

export interface Sensor {
  id: string;
  name: string;
  type: 'temperature' | 'humidity' | 'pressure';
  value: number;
  unit: string;
  status: 'online' | 'offline' | 'warning';
  lastUpdated: Date;
}

@Injectable({
  providedIn: 'root'
})
export class SensorService {
  private sensorsSignal = signal<Sensor[]>([
    { id: '1', name: 'Server Room', type: 'temperature', value: 22, unit: '°C', status: 'online', lastUpdated: new Date() },
    { id: '2', name: 'Main Office', type: 'humidity', value: 45, unit: '%', status: 'online', lastUpdated: new Date() },
    { id: '3', name: 'Water Pump', type: 'pressure', value: 1.2, unit: 'bar', status: 'warning', lastUpdated: new Date() }
  ]);

  public readonly sensors = this.sensorsSignal.asReadonly();

  constructor() {
    this.startMockRealtimeUpdates();
  }

  private startMockRealtimeUpdates(): void {
    // מפעיל קוד כל 2 שניות בצורה ריאקטיבית
    timer(0, 2000).subscribe(() => {
      this.sensorsSignal.update(currentSensors => 
        currentSensors.map(sensor => {
          const change = (Math.random() - 0.5) * 2;
          const newValue = parseFloat((sensor.value + change).toFixed(1));
          
          // הגדרת טיפוס קשיחה ותקינה
          let status: 'online' | 'offline' | 'warning' = 'online';
          if (sensor.type === 'temperature' && newValue > 25) {
            status = 'warning';
          }

          return { 
            ...sensor, 
            value: newValue, 
            status: status, 
            lastUpdated: new Date() 
          };
        })
      );
    });
  }
}
