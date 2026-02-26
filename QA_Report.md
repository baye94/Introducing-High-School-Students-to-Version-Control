# QA Report

## Unit Tests Written
We have written a suite of unit tests for the core features of the project using `pytest`. The tested features reside in `math_operations.py` and cover the following functionalities:
- Addition (`test_add`)
- Subtraction (`test_subtract`)
- Multiplication (`test_multiply`)
- Division, including division by zero exception handling (`test_divide`)

These tests verify boundary conditions and typical use cases. Running the tests currently yields a 100% pass rate.

## Linter Issues Detected
Using `flake8` as our primary linter, we ran consistency checks across the codebase.
Upon initial development, the following typical issues were identified and subsequently resolved:
- `E302`: Expected 2 blank lines, found 1 (before function definitions).
- `W292`: No newline at end of file.

The CI pipeline enforcing standard code style rules automatically flagged these. They have since been corrected ensuring adherence to PEP 8 standards.

## Code Review Summary
During the peer review process conducted via GitHub Pull Requests, the following feedback was discussed and integrated:
- **Refactoring basic checks**: A peer suggested explicitly raising a `ValueError` with a clear message when division by zero occurs rather than relying on Python's built-in `ZeroDivisionError`. This enhancement improved the clarity of the error messages.
- **Test coverage**: A reviewer pointed out that the addition function lacked testing for negative numbers. A new test case (`add(-1, 1) == 0`) was added based on this feedback.
