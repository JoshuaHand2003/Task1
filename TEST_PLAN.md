# Test Plan – Laptop Management Application

## 1. Introduction

The purpose of this test plan is to check that the laptop management
application works correctly and that all its main features operate
as expected.

AI will be used to help identify test cases and generate Playwright
test scripts.

## 2. Testing Tools

- Playwright – automated application testing.
- ChatGPT – helping to design tests and generate test code.
- PocketBase – checking database operations.
- Redis – checking homepage caching.
- Bunny.net – checking image delivery.

## 3. Testing Approach

Each page and its features will be tested.

Testing will include:
- Checking that pages load correctly.
- Testing buttons and forms.
- Checking database operations.
- Testing valid and invalid inputs.
- Testing unusual characters and long strings.
- Checking API responses.
- Checking external services.

## 4. Test Cases

| ID | Area | Test |
|---|---|---|
| TC01 | Home | Check homepage loads |
| TC02 | Home | Check Redis homepage text appears |
| TC03 | Products | Check products are displayed |
| TC04 | Products | Check laptop images load from Bunny CDN |
| TC05 | Add Product | Check all input fields work |
| TC06 | Add Product | Check a product can be submitted |
| TC07 | Add Product | Test empty fields |
| TC08 | Add Product | Test numbers and special characters |
| TC09 | Add Product | Test long and unusual text |
| TC10 | Single Product | Retrieve a product using its ID |
| TC11 | Single Product | Test an invalid product ID |
| TC12 | Edit Product | Check existing products are displayed |
| TC13 | Edit Product | Update an existing laptop |
| TC14 | Edit Product | Test invalid submissions |
| TC15 | Delete Product | Check products are displayed |
| TC16 | Delete Product | Delete a selected laptop |
| TC17 | Delete Product | Check other laptops remain |
| TC18 | API | Check all products can be retrieved |
| TC19 | API | Check individual product retrieval |
| TC20 | API | Check product creation |
| TC21 | API | Check product updates |
| TC22 | API | Check product deletion |
| TC23 | Redis | Check homepage text can be retrieved |
| TC24 | CDN | Check Bunny image URLs load |
| TC25 | Nginx | Check normal requests work |
| TC26 | Nginx | Check excessive requests return 429 |

## 5. Input Testing

The Add Product form will be tested using:

- Normal text
- Numbers
- Empty fields
- Long strings
- Special characters
- Spaces
- Unusual combinations of letters and numbers

## 6. Expected Results

All pages should load correctly and their features should
work as expected.

Products should be saved, retrieved, updated and deleted
correctly in PocketBase.

Invalid inputs should be handled appropriately.

Redis should retrieve the homepage text and Bunny CDN
should deliver the laptop images.

Nginx should restrict excessive requests.

## 7. AI Involvement

ChatGPT will be used to identify suitable test cases,
suggest different types of testing and assist in generating
Playwright test scripts.

The generated tests will be reviewed, executed and corrected
where necessary.

## 8. Test Results

The results of the automated tests will be recorded using
the Playwright HTML report.

GitHub Actions will also be used to automate the testing
process when code is pushed to GitHub.