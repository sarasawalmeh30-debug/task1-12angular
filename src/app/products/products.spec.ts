import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { Products } from './products';

describe('Products', () => {
  let component: Products;
  let fixture: ComponentFixture<Products>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Products],
      imports: [RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Products);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('loads products from the subscription and reloads after clicking Delete', async () => {
    expect(component).toBeTruthy();
    const cards = () => (fixture.nativeElement as HTMLElement).querySelectorAll('.card');
    expect(cards().length).toBe(9);

    cards()[0].querySelector('button')?.click();
    await fixture.whenStable();

    expect(cards().length).toBe(8);
  });
});
