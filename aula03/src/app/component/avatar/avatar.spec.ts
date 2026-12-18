import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Avatar } from './avatar';

describe('Avatar', () => {
  let component: Avatar;
  let fixture: ComponentFixture<Avatar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Avatar],
    }).compileComponents();

    fixture = TestBed.createComponent(Avatar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('renders the profile name', () => {
    const name = fixture.nativeElement.querySelector('.account span');
    expect(name?.textContent.trim()).toBe('Nuno');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
