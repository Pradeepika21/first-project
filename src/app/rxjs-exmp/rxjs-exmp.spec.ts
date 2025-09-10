import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjsExmp } from './rxjs-exmp';

describe('RxjsExmp', () => {
  let component: RxjsExmp;
  let fixture: ComponentFixture<RxjsExmp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsExmp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RxjsExmp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
