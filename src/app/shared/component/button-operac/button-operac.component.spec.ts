import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TEST_IMPORTS, TEST_PROVIDERS } from '../../../testing/test-helpers';

import { ButtonOperacComponent } from './button-operac.component';

describe('ButtonOperacComponent', () => {
  let component: ButtonOperacComponent;
  let fixture: ComponentFixture<ButtonOperacComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      providers: TEST_PROVIDERS
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonOperacComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
