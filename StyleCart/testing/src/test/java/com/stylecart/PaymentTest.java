package com.stylecart;

import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class PaymentTest extends BaseTest {
    @Test
    public void demoCheckoutPlacesOrder() {
        open("login.html");
        driver.findElement(By.id("login-email")).sendKeys("demo@stylecart.test");
        driver.findElement(By.id("login-password")).sendKeys("StyleCart123");
        driver.findElement(By.cssSelector("#login-form button[type='submit']")).click();
        driver.findElement(By.cssSelector(".add-to-cart")).click();
        open("payment.html");
        driver.findElement(By.id("shipping-address")).sendKeys("123 Sample Street, Pune");
        driver.findElement(By.id("payment-method")).sendKeys("Cash on delivery");
        driver.findElement(By.cssSelector("#payment-form button[type='submit']")).click();
        Assert.assertTrue(driver.getCurrentUrl().contains("success.html"), "Expected order confirmation page");
        Assert.assertTrue(driver.findElement(By.id("order-message")).getText().contains("Order"));
    }
}
