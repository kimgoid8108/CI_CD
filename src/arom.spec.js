const { dubai } = require("./arom.js");

test(dubai, () => {
  expect(dubai("초콜릿")).toBe("초콜릿 두바이 음식!");
});

test(dubai, () => {
  expect(dubai("딸기")).toBe("딸기 두바이 음식!");
});
