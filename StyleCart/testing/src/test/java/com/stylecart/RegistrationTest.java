package com.stylecart;

import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class RegistrationTest extends BaseTest {
    @Test
    public void registerWithValidDetailsShowsSuccess() {
        open("register.html");
        String uniqueEmail = "student" + System.currentTimeMillis() + "@example.test";
        driver.findElement(By.id("reg-name")).sendKeys("Test Student");
        driver.findElement(By.id("reg-email")).sendKeys(uniqueEmail);
        driver.findElement(By.id("reg-password")).sendKeys("Student123");
        driver.findElement(By.id("reg-confirm")).sendKeys("Student123");
        driver.findElement(By.cssSelector("#register-form button[type='submit']")).click();
        String message = driver.findElement(By.id("register-message")).getText();
        Assert.assertTrue(message.contains("Registration successful"), message);
    }

    @Test
    public void mismatchedPasswordsShowError() {
        open("register.html");
        driver.findElement(By.id("reg-name")).sendKeys("Test Student");
        driver.findElement(By.id("reg-email")).sendKeys("mismatch@example.test");
        driver.findElement(By.id("reg-password")).sendKeys("Student123");
        driver.findElement(By.id("reg-confirm")).sendKeys("Different123");
        driver.findElement(By.cssSelector("#register-form button[type='submit']")).click();
        Assert.assertTrue(driver.findElement(By.id("register-message")).getText().contains("do not match"));
    }
}
