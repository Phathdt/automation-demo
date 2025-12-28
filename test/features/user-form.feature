Feature: User Form Submission
  As a user
  I want to submit my name and age
  So that I receive a personalized greeting

  Background:
    Given I am on the user form page

  @smoke
  Scenario: Successfully submit form with valid data
    When I enter "John Doe" as my name
    And I enter "john@example.com" as my email
    And I enter 25 as my age
    And I check the terms checkbox
    And I click the submit button
    Then I should see a success toast with message "Welcome John Doe! Email: john@example.com, Age: 25"

  @smoke
  Scenario: Submit form with different user
    When I fill the form with name "Jane Smith" and age 30
    And I enter "jane@example.com" as my email
    And I check the terms checkbox
    And I submit the form
    Then I should see a toast message containing "Jane Smith"
    And I should see a toast message containing "jane@example.com"
    And I should see a toast message containing "30"

  @validation
  Scenario Outline: Form validation with various inputs
    When I enter "<name>" as my name
    And I enter "<email>" as my email
    And I enter <age> as my age
    And I check the terms checkbox
    And I click the submit button
    Then I should see a success toast with message "Welcome <name>! Email: <email>, Age: <age>"

    Examples:
      | name        | email              | age |
      | Alice       | alice@example.com  | 18  |
      | Bob Wilson  | bob@example.org    | 65  |
      | Test User   | test@example.co.uk | 1   |

  @negative
  Scenario: Form requires name input
    When I enter "" as my name
    And I enter "test@example.com" as my email
    And I enter 25 as my age
    And I check the terms checkbox
    And I click the submit button
    Then I should not see a success toast

  @ui
  Scenario: Page displays correct title
    Then I should see the page title "User Form"

  @ui
  Scenario: Form has default age value
    Then the age input should have value "1"
