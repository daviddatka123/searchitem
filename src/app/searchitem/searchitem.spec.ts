import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Searchitem } from './searchitem';

describe('Searchitem', () => {
  let component: Searchitem;
  let fixture: ComponentFixture<Searchitem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Searchitem],
    }).compileComponents();

    fixture = TestBed.createComponent(Searchitem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
