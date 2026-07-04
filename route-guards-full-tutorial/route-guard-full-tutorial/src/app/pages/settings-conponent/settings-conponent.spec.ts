import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingsConponent } from './settings-conponent';

describe('SettingsConponent', () => {
  let component: SettingsConponent;
  let fixture: ComponentFixture<SettingsConponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingsConponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SettingsConponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
