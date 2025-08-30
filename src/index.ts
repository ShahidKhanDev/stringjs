// export * from "./case";
// export * from "./trim";
// export * from "./validate";
// export * from "./modify";
// export * from "./words";
// export * from "./misc";


import * as caseFns from "./case";
import * as trimFns from "./trim";
import * as validateFns from "./validate";
import * as modifyFns from "./modify";
import * as wordFns from "./words";
import * as miscFns from "./misc";

export * from "./case";
export * from "./trim";
export * from "./validate";
export * from "./modify";
export * from "./words";
export * from "./misc";

const stringHelper = {
  ...caseFns,
  ...trimFns,
  ...validateFns,
  ...modifyFns,
  ...wordFns,
  ...miscFns,
};

export default stringHelper;
