import { authGuard } from './auth.guard';

describe('authGuard', () => {
  it('allows access when session token exists', () => {
    spyOn(sessionStorage, 'getItem').and.returnValue('token');
    expect(authGuard({} as never, {} as never)).toBeTrue();
  });

  it('denies access when session token is missing', () => {
    spyOn(sessionStorage, 'getItem').and.returnValue(null);
    expect(authGuard({} as never, {} as never)).toBeFalse();
  });
});