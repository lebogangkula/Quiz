import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StartTest } from './start-test';

describe('StartTest', () => {
  let component: StartTest;
  let fixture: ComponentFixture<StartTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StartTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StartTest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
