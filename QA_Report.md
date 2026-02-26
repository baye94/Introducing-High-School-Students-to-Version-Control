# QA Report

## Unit Tests Written
We have written a suite of unit tests for the core features of the project using `Jest`. The tested features reside in `mathOperations.js` and cover the following functionalities:
- Addition (`add should return the sum of two numbers`)
- Subtraction (`subtract should return the difference of two numbers`)
- Multiplication (`multiply should return the product of two numbers`)
- Division, including division by zero exception handling (`divide should throw an error when dividing by zero`)

These tests verify boundary conditions and typical use cases. Running the tests via `npm test` currently yields a 100% pass rate.

## Linter Issues Detected
Using `ESLint` as our primary linter, we ran consistency checks across the codebase.
Upon initial development, the following typical issues were identified and subsequently resolved:
- Missing semicolons at the ends of statements.
- Inconsistent use of single vs. double quotes for strings.

The CI pipeline enforcing standard code style rules automatically flagged these. They have since been corrected ensuring adherence to our ESLint configuration rules.

## Code Review Summary
During the peer review process conducted via GitHub Pull Requests, the following feedback was discussed and integrated:
- **Refactoring basic checks**: A peer suggested explicitly throwing an `Error` with a clear message when division by zero occurs rather than relying on JavaScript returning `Infinity`. This enhancement improved the clarity of the error handling.
- **Test coverage**: A reviewer pointed out that the addition function lacked testing for negative numbers. A new test case (`expect(add(-1, 1)).toBe(0)`) was added based on this feedback.
