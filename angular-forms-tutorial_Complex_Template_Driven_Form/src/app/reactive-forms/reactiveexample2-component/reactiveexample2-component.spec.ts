import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reactiveexample2Component } from './reactiveexample2-component';

describe('Reactiveexample2Component', () => {
  let component: Reactiveexample2Component;
  let fixture: ComponentFixture<Reactiveexample2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reactiveexample2Component],
    }).compileComponents();

    fixture = TestBed.createComponent(Reactiveexample2Component);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
