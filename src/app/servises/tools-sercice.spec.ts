import { TestBed } from '@angular/core/testing';

import { ToolsSercice } from './tools-sercice';

describe('ToolsSercice', () => {
  let service: ToolsSercice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ToolsSercice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
