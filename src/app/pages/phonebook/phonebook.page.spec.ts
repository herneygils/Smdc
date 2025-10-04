import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhonebookPage } from './phonebook.page';

describe('PhonebookPage', () => {
  let component: PhonebookPage;
  let fixture: ComponentFixture<PhonebookPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PhonebookPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
