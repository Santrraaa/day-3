import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataEng } from './data-eng';

describe('DataEng', () => {
  let component: DataEng;
  let fixture: ComponentFixture<DataEng>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataEng]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataEng);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
