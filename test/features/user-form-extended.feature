Feature: User Form - Extended Features (Email, Terms, Reset)
  As a user
  I want to provide email, accept terms, and reset my form
  So that I can complete registration and manage form state

  Background:
    Given I am on the user form page

  @smoke
  Scenario: Submit form with all valid fields
    When I fill the complete form with:
      | name   | John Doe              |
      | email  | john.doe@example.com  |
      | age    | 30                    |
      | terms  | true                  |
    And I click the submit button
    Then I should see a success toast with message "Welcome John Doe! Email: john.doe@example.com, Age: 30"

  @smoke
  Scenario: Submit with different user and valid email
    When I fill the complete form with:
      | name   | Jane Smith           |
      | email  | jane.smith@email.com |
      | age    | 28                   |
      | terms  | true                 |
    And I click the submit button
    Then I should see a toast message containing "Welcome Jane Smith"
    And I should see a toast message containing "jane.smith@email.com"
    And I should see a toast message containing "28"

  @email
  Scenario Outline: Valid email format validation
    When I fill the complete form with:
      | name   | Test User        |
      | email  | <email>          |
      | age    | 25               |
      | terms  | true             |
    And I click the submit button
    Then I should see a success toast with message "Welcome Test User! Email: <email>, Age: 25"

    Examples:
      | email                      |
      | user@example.com           |
      | test.user@domain.co.uk     |
      | john+label@example.org     |
      | firstname.lastname@site.io |

  @email
  Scenario Outline: Invalid email format validation
    When I enter "Valid Name" as my name
    And I enter "<invalid_email>" as my email
    And I enter 25 as my age
    And I check the terms checkbox
    And I click the submit button
    Then I should not see a success toast
    And I should see form validation error for email field

    Examples:
      | invalid_email          |
      | invalidemail           |
      | user@                  |
      | @example.com           |
      | user name@example.com  |
      | user@example           |

  @terms
  Scenario: Terms checkbox must be checked to submit
    When I enter "John Doe" as my name
    And I enter "john@example.com" as my email
    And I enter 30 as my age
    And I do not check the terms checkbox
    And I click the submit button
    Then I should not see a success toast
    And I should see form validation error for terms field

  @terms
  Scenario: Submit succeeds when terms are accepted
    When I fill the complete form with:
      | name   | Alice Johnson         |
      | email  | alice@example.com     |
      | age    | 35                    |
      | terms  | true                  |
    And I click the submit button
    Then I should see a success toast with message "Welcome Alice Johnson! Email: alice@example.com, Age: 35"

  @terms
  Scenario: Can uncheck and recheck terms
    When I check the terms checkbox
    Then the terms checkbox should be checked
    When I uncheck the terms checkbox
    Then the terms checkbox should not be checked
    When I check the terms checkbox again
    Then the terms checkbox should be checked

  @reset
  Scenario: Reset button clears all form fields
    When I fill the complete form with:
      | name   | Reset Test User      |
      | email  | reset@example.com    |
      | age    | 40                   |
      | terms  | true                 |
    And I click the reset button
    Then the form should be empty
    And the name input should be empty
    And the email input should be empty
    And the age input should have value "1"
    And the terms checkbox should not be checked

  @reset
  Scenario: Reset button shows reset toast message
    When I fill the complete form with:
      | name   | Bob Wilson           |
      | email  | bob@example.com      |
      | age    | 45                   |
      | terms  | true                 |
    And I click the reset button
    Then I should see a toast message containing "Form has been reset"

  @reset
  Scenario: Can submit after reset
    When I fill the complete form with:
      | name   | First Attempt        |
      | email  | first@example.com    |
      | age    | 20                   |
      | terms  | true                 |
    And I click the reset button
    And I fill the complete form with:
      | name   | Second Attempt       |
      | email  | second@example.com   |
      | age    | 25                   |
      | terms  | true                 |
    And I click the submit button
    Then I should see a success toast with message "Welcome Second Attempt! Email: second@example.com, Age: 25"

  @negative
  Scenario: Cannot submit without accepting terms
    When I enter "John Doe" as my name
    And I enter "john@example.com" as my email
    And I enter 30 as my age
    And I click the submit button
    Then I should not see a success toast

  @negative
  Scenario: Cannot submit with missing name
    When I enter "" as my name
    And I enter "email@example.com" as my email
    And I enter 25 as my age
    And I check the terms checkbox
    And I click the submit button
    Then I should not see a success toast
    And I should see form validation error for name field

  @negative
  Scenario: Cannot submit with missing email
    When I enter "John Doe" as my name
    And I enter "" as my email
    And I enter 25 as my age
    And I check the terms checkbox
    And I click the submit button
    Then I should not see a success toast
    And I should see form validation error for email field

  @negative
  Scenario: Cannot submit with invalid age
    When I enter "John Doe" as my name
    And I enter "john@example.com" as my email
    And I enter 0 as my age
    And I check the terms checkbox
    And I click the submit button
    Then I should not see a success toast
    And I should see form validation error for age field

  @validation
  Scenario Outline: Complete form validation with multiple valid combinations
    When I fill the complete form with:
      | name   | <name>   |
      | email  | <email>  |
      | age    | <age>    |
      | terms  | true     |
    And I click the submit button
    Then I should see a success toast with message "Welcome <name>! Email: <email>, Age: <age>"

    Examples:
      | name               | email                   | age |
      | Alice Brown        | alice.brown@example.com | 18  |
      | Bob White          | bob.white@domain.org    | 65  |
      | Charlie Davis      | charlie@test.co.uk      | 1   |
      | Diana Jackson      | diana.j@site.io         | 99  |
