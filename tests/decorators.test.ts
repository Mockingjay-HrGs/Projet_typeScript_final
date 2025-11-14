import { timestamp } from '../src/decorators/timestamp';
import { validate } from '../src/decorators/validate';

describe('validate decorator', () => {
  class Test {
    @validate({ requiredArgs: 2 })
    m(a: string, b: string) { return a + b; }
  }
  it('throws if not enough arguments', () => {
    const t = new Test();
    expect(() => (t as any).m('a')).toThrow();
  });
});

describe('timestamp decorator', () => {
  const spy = jest.spyOn(console, 'log').mockImplementation();
  class Test { @timestamp() m() { return 1; } }

  it('logs timestamp', () => {
    const t = new Test();
    t.m();
    expect(spy).toHaveBeenCalled();
  });
});