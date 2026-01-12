const { getLength } = require("./string.util.js");

test("아롬베이크는 영어로 몇자임?", () => {
  expect(getLength("arombake")).toBe(8);
});
