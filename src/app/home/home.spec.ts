import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { Home } from './home';
import { ProductService } from '../services/product.service';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Home],
      imports: [RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('loads the updated overview counts when Home is reopened after a deletion', async () => {
    expect(component).toBeTruthy();
    const overview = () => (fixture.nativeElement as HTMLElement).querySelector('.overview')?.textContent;
    expect(overview()).toContain('9 Total Products');
    expect(overview()).toContain('6 Available Products');

    fixture.destroy();
    TestBed.inject(ProductService).deleteProduct(1);
    fixture = TestBed.createComponent(Home);
    await fixture.whenStable();

    expect(overview()).toContain('8 Total Products');
    expect(overview()).toContain('5 Available Products');
  });
});
