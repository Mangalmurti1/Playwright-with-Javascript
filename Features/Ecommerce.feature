Feature: Ecommerce Validations

  Scenario: Placing the order
  Given a login to Ecommerce application with "onkar123@gmail.com" and "Test@12345Mahesh"
    When add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" displayed in the Cart
    When Enter valid details like "z" & " Czech Republic" and Place the order
    Then Verify Order is present in the OrderHistory

   