package com.stylecart;

import org.openqa.selenium.By;
import org.testng.Assert;
import org.testng.annotations.Test;

public class ProductsTest extends BaseTest {
    private void login() {
        open("login.html");
        driver.findElement(By.id("login-email")).sendKeys("demo@stylecart.test");
        driver.findElement(By.id("login-password")).sendKeys("StyleCart123");
        driver.findElement(By.cssSelector("#login-form button[type='submit']")).click();
    }

    @Test
    public void productsAreDisplayedAndSearchWorks() {
        login();
        Assert.assertTrue(driver.findElements(By.cssSelector(".product-card")).size() > 0, "Products should be displayed");
        driver.findElement(By.id("product-search")).sendKeys("shirt");
        Assert.assertTrue(driver.findElements(By.cssSelector(".product-card")).size() > 0, "Search should find shirt products");
    }

    @Test
    public void addProductToCartUpdatesCartCount() {
        login();
        driver.findElement(By.cssSelector(".add-to-cart")).click();
        Assert.assertEquals(driver.findElement(By.cssSelector("[data-cart-count]")).getText(), "1");
    }
}
