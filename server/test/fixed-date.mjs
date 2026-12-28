// Freeze time so two health responses have identical bodies during the cache test.
const instant = "2026-01-01T00:00:00.000Z";
const NativeDate = Date;

globalThis.Date = class extends NativeDate {
  constructor(...args) {
    if (args.length === 0) {
      super(instant);
    } else {
      super(...args);
    }
  }

  static now() {
    return NativeDate.parse(instant);
  }
};
