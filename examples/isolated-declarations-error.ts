import { message } from "./shared.js";

// This is intentionally excluded from the build. Run the demo script to see TS9039.
export function inferredFromFunction() {
  return message;
}
