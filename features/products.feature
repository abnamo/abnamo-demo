Feature: Products

	Background:
		Given I open the site "Products"

	Scenario: See what is low on stock
		When I press the tab "Low Stock"
		Then I should see 3 rows
		And I expect that the button "Reorder" is "disabled"

	Scenario: Reorder what is low on stock
		When I press the tab "Low Stock"
		And I press the 1. checkbox in the row "Ikura"
		And I press the button "Reorder"
		Then I should see the text "10 units of each have arrived" at the "message toast"
		And I should see 2 rows

	Scenario: What was reordered is in stock again
		When I press the tab "Low Stock"
		And I press the 1. checkbox in the row "Ikura"
		And I press the button "Reorder"
		And I press the tab "In Stock"
		Then I should see rows
			| Product | Stock |
			| Ikura   | 14    |
