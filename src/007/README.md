# Implement form state management

In this exercise we will implement form state management for a register form, we will use the `react-hook-form` library to manage the form state. We'll use `zod` to validate the form data.

## Rules

- The form has 4 fields: email, password, terms and newsletter
- The submit button should be disabled until the form is valid and while the form is submitting
- The email field should be required and should have a valid email format
- The password field should be required and should have a minimum length of 8 characters
- The terms field should be required and should be a boolean
- The newsletter field is optional and should be a boolean
- The email and password fields should show an error message if the field is invalid
- The form should have default values for the fields
- The form should reset after submitting successfully
