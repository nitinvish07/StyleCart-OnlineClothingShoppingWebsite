package com.stylecart;

import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class LogoutTest extends BaseTest {
    @Test
    public void logoutReturnsUserToLoginPage() {
        open("login.html");
        driver.findElement(By.id("login-email")).sendKeys("demo@stylecart.test");
        driver.findElement(By.id("login-password")).sendKeys("StyleCart123");
        driver.findElement(By.cssSelector("#login-form button[type='submit']")).click();
        driver.findElement(By.cssSelector("[data-logout]")).click();
        Assert.assertTrue(driver.getCurrentUrl().contains("login.html"), "Expected login page after logout");
        Assert.assertTrue(driver.findElement(By.id("login-message")).getText().contains("logged out"));
    }
}
