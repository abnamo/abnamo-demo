Feature: Shop

	Background:
		Given I open the site "Shop"

	Scenario: Find a product
		When I write "chef" into "Search by name"
		And I press "Enter" key
		Then I should see 2 rows
		And I should see the row "Chef Anton's Gumbo Mix"

	Scenario: The cart adds up
		When I press the button "Add to Cart" in the row "Chai"
		And I press the button "Add to Cart" in the row "Chai"
		And I press the button "Add to Cart" in the row "Ikura"
		And I press the button "Cart (3)"
		Then I should see the text "29.00" at the "page footer"
		And I expect that the button "Place Order" is "disabled"

	Scenario: Take something out of the cart
		When I press the button "Add to Cart" in the row "Chai"
		And I press the button "Add to Cart" in the row "Ikura"
		And I press the button "Cart (2)"
		And I press the button "Delete" in the row "Chai"
		Then I should not see the row "Chai"
		And I should see the text "13.00" at the "page footer"

	Scenario: Order more than there is
		When I press the button "Add to Cart" in the row "Ikura"
		And I press the button "Cart (1)"
		And I write "5" into the 1. input in the row "Ikura"
		And I write "Ada's Deli" into "Customer"
		And I write "Main Street 1" into "Address"
		And I write "10115" into "Postal Code"
		And I write "Berlin" into "City"
		And I write "Germany" into "Country"
		And I press the button "Place Order"
		Then I should see the text "Only 4 units of Ikura are in stock" at the "dialog"

	Scenario: Order less after that
		When I press the button "Add to Cart" in the row "Ikura"
		And I press the button "Cart (1)"
		And I write "5" into the 1. input in the row "Ikura"
		And I write "Ada's Deli" into "Customer"
		And I write "Main Street 1" into "Address"
		And I write "10115" into "Postal Code"
		And I write "Berlin" into "City"
		And I write "Germany" into "Country"
		And I press the button "Place Order"
		And I press the button "Close" at the "dialog"
		And I write "4" into the 1. input in the row "Ikura"
		And I press the button "Place Order"
		Then I should see the text "Order 10011 has been placed" at the "dialog"
