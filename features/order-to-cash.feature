@journey @mode:serial
Feature: Order to cash

	One order through all three apps: each scenario goes on where the one before ended

	Scenario: A customer orders
		Given I open the site "Shop"
		When I press the button "Add to Cart" in the row "Ikura"
		And I press the button "Cart (1)"
		And I write "2" into the 1. input in the row "Ikura"
		And I write "Ada's Deli" into "Customer"
		And I write "Main Street 1" into "Address"
		And I write "10115" into "Postal Code"
		And I write "Berlin" into "City"
		And I write "Germany" into "Country"
		And I press the button "Place Order"
		Then I should see the text "Order 10011 has been placed" at the "dialog"

	Scenario: The order has arrived
		Given I navigate to the site "Orders"
		Then I should see rows
			| Order | Customer   | Status | Total     |
			| 10011 | Ada's Deli | New    | 26.00 EUR |

	Scenario: We ship it
		Given I navigate to the site "Orders"
		When I press the row "10011"
		And I press the button "Ship"
		Then I should see the text "Shipped"
		And I should see rows
			| Product | Quantity | Price     |
			| Ikura   | 2        | 13.00 EUR |

	Scenario: The customer pays
		Given I navigate to the site "Orders"
		When I press the button "Back"
		And I press the row "10011"
		And I press the button "Confirm Payment"
		Then I should see the text "Paid"
		And I should not see the button "Confirm Payment"

	Scenario: The stock is lower
		Given I navigate to the site "Products"
		Then I should see rows
			| Product | Stock |
			| Ikura   | 2     |
		And no errors occurred
