package com.stylecart;

import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class LoginTest extends BaseTest {
    @Test
    public void validDemoLoginOpensProducts() {
        open("login.html");
        driver.findElement(By.id("login-email")).sendKeys("demo@stylecart.test");
        driver.findElement(By.id("login-password")).sendKeys("StyleCart123");
        driver.findElement(By.cssSelector("#login-form button[type='submit']")).click();
        Assert.assertTrue(driver.getCurrentUrl().contains("products.html"), "Expected products page after login");
    }

    @Test
    public void invalidLoginShowsError() {
        open("login.html");
        driver.findElement(By.id("login-email")).sendKeys("wrong@example.test");
        driver.findElement(By.id("login-password")).sendKeys("incorrect");
        driver.findElement(By.cssSelector("#login-form button[type='submit']")).click();
        Assert.assertTrue(driver.findElement(By.id("login-message")).getText().contains("Invalid"));
    }
}
