Feature: Start page

	Scenario: Go to an app and back
		Given I open the site "Start Page"
		Then I should see the link "Orders"
		When I press the link "Orders"
		Then I should see 10 rows
		When I press the row "10010"
		And I press the button "Back"
		Then I should see 10 rows
		When I press the button "Back"
		Then I should see the link "Shop"
		And no errors occurred

	Scenario: An app opened by its address goes back to the start page
		Given I open the site "Products"
		When I press the button "Back"
		Then I should see the link "Shop"

	Scenario: Start over with the sample data
		Given I open the site "Products"
		When I press the row "Ikura"
		And I press the button "Back"
		And I press the link "Start over"
		Then I should see the link "Shop"
		And the URL should contain "sap-client="
