Feature: Ecommerce Validations

Scenario Outline: Invalid login Details
  Given login to the Ecommerce2 application with "<username>" and "<password>"
  Then verify the error message is displayed.

  Examples:
 | username             | password           |
 | Mahesh123@gmail.com  | Vinod@12345Mahesh  | 
 | Dinesh321@outlook.com| Mahesh123          |  

 Scenario: Placing the order
  Given a login to Ecommerce application with "onkar123@gmail.com" and "Test@12345Mahesh"
    When add "ADIDAS ORIGINAL" to Cart
    Then Verify "ADIDAS ORIGINAL" displayed in the Cart
    When Enter valid details like "ve" & " Venezuela" and Place the order
    Then Verify Order is present in the OrderHistory