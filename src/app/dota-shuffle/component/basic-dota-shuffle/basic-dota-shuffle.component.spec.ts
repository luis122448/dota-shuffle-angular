import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TEST_IMPORTS, TEST_PROVIDERS } from '../../../testing/test-helpers';

import { BasicDotaShuffleComponent } from './basic-dota-shuffle.component';

describe('BasicDotaShuffleComponent', () => {
  let component: BasicDotaShuffleComponent;
  let fixture: ComponentFixture<BasicDotaShuffleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: TEST_IMPORTS,
      providers: TEST_PROVIDERS
    });
    fixture = TestBed.createComponent(BasicDotaShuffleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
