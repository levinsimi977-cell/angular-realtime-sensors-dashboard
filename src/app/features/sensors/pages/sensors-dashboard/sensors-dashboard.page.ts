import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SensorService } from '../../../../core/services/sensor';
import { SensorCardComponent } from '../../components/sensor-card/sensor-card.component';

@Component({
  selector: 'app-sensors-dashboard',
  standalone: true,
  imports: [CommonModule, SensorCardComponent],
  templateUrl: './sensors-dashboard.page.html',
  styleUrl: './sensors-dashboard.page.css'
})
export class SensorsDashboardPage {
  // שימוש ב-inject() החדש במקום Constructor Injection - המוסכמה המודרנית באנגולר
  private sensorService = inject(SensorService);
  // חשיפת הסיגנל לקריאה בלבד ישירות לטמפלייט
  public sensors = this.sensorService.sensors;
  handleSensorClick(sensorId: string): void {
    console.log(`חיישן נבחר ברמת הרכיב החכם: ${sensorId}`);
  }
}
