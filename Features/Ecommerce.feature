Feature: Ecommerce Validations
@Regression
  Scenario: Placing the order
  Given a login to Ecommerce application with "onkar123@gmail.com" and "Test@12345Mahesh"
    When add "ADIDAS ORIGINAL" to Cart
    Then Verify "ADIDAS ORIGINAL" displayed in the Cart
    When Enter valid details like "ve" & " Venezuela" and Place the order
    Then Verify Order is present in the OrderHistory

   

 