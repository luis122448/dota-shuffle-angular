import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TEST_IMPORTS, TEST_PROVIDERS } from '../../../testing/test-helpers';

import { LayoutDotaShuffleComponent } from './layout-dota-shuffle.component';

describe('LayoutDotaShuffleComponent', () => {
  let component: LayoutDotaShuffleComponent;
  let fixture: ComponentFixture<LayoutDotaShuffleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      providers: TEST_PROVIDERS
    });
    fixture = TestBed.createComponent(LayoutDotaShuffleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
