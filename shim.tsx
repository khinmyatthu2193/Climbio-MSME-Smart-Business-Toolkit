import React from "react";

if (typeof React.useInsertionEffect === "undefined") {
  // @ts-ignore
  React.useInsertionEffect = React.useLayoutEffect;
}
