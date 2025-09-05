# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![Desktop Design](./screenshot.png)

### Links

- Solution URL: [Frontend Mentor Solution](https://angie-create.github.io/newsletter-sign-up-with-success-message-main/)
- Live Site URL: [Live Site](https://github.com/angie-create/newsletter-sign-up-with-success-message-main)

## My process


### What I learned

Working on this project helped me improve several key areas:


**Form Validation with JavaScript:**
```js
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim()) {
    showError('Valid email required');
    return false;
  }
  if (!emailRegex.test(email)) {
    showError('Valid email required');
    return false;
  }
  return true;
}
```

### Continued development

Areas I want to continue focusing on in future projects:

- **Accessibility**: Improving ARIA labels, keyboard navigation, and screen reader support
- **Advanced CSS**: Exploring CSS container queries for more responsive designs
- **JavaScript patterns**: Implementing more robust form validation and error handling
- **Performance optimization**: Optimizing images and CSS for faster load times

### Useful resources

- [CSS Custom Properties Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/--*) - Helped me understand CSS variables and create a consistent design system
- [Form Validation Best Practices](https://web.dev/sign-up-form-best-practices/) - Great resource for accessible and user-friendly form validation
- [CSS Grid Complete Guide](https://css-tricks.com/snippets/css/complete-guide-grid/) - Essential reference for CSS Grid layout techniques

## Author

- Website - [Angie P](https://surf-spray-98102403.figma.site/)
- Frontend Mentor - [@angie-create](https://www.frontendmentor.io/profile/angie-create)