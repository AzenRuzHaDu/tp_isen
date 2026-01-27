import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Likestat } from './likestat';

describe('Likestat', () => {
  let component: Likestat;
  let fixture: ComponentFixture<Likestat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Likestat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Likestat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
