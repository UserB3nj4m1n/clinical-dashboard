import { TestBed } from '@angular/core/testing';

import { PieConditionService } from './pie-condition.service';

describe('PieConditionService', () => {
  let service: PieConditionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PieConditionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
