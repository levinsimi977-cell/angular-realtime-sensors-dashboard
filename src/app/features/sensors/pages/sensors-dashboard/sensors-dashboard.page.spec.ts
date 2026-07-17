import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SensorsDashboardPage } from './sensors-dashboard.page';

describe('SensorsDashboardPage', () => {
  let component: SensorsDashboardPage;
  let fixture: ComponentFixture<SensorsDashboardPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SensorsDashboardPage],
    }).compileComponents();

    fixture = TestBed.createComponent(SensorsDashboardPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
