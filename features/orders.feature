Feature: Orders

	Scenario: Find a customer's orders
		Given I open the site "Orders"
		When I write "berglunds" into "Search by customer"
		And I press "Enter" key
		Then I should see 2 rows

	Scenario: An order says who it is for
		Given I open the site "Order" with the parameters: "10010"
		Then the value of "Customer" is "Berglunds snabbköp"
		And I should see the text "Order 10010"

	Scenario: Ship an order
		Given I open the site "Order" with the parameters: "10010"
		When I press the button "Ship"
		Then I should see the text "Shipped"
		And I should see the button "Confirm Payment"
