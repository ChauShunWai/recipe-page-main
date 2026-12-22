# Frontend Mentor - Recipe page solution

This is a solution to the [Recipe page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/recipe-page-KiTsR8QQKm). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The Challenge

Attempt to recreate pixel-perfect recipe page from Figma design.

### Screenshot

![Desktop View](./screenshots/desktop.png)
![Tablet View](./screenshots/tablet.png)
![Mobile View](./screenshots/mobile.png)

### Links

- Solution URL: [Add solution URL here](https://github.com/ChauShunWai/recipe-page-main)
- Live Site URL: [Add live site URL here](https://klaus-recipe-page.netlify.app)

## My process

### Built with

- Semantic HTML5 markup
- CSS Grid
- Mobile-first workflow
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Vite](https://vite.dev/) - Build Tool
- [ESLint](https://eslint.org/) - Static code analysis tool
- [Prettier](https://prettier.io/) - Code formatting tool

### What I learned

To be fair, I know most of the stuff already before starting this challenge considering this challenge is pretty similar to the last few challenges I have done, but just longer/more verbose. It is more "what I reinforced" more than "what I learned". So I will use this section as a note to talk about what skills I reinforced.

1. I am getting more used to preloading font files for better perceived performance.

```html
 <link
  rel="preload"
  href="./src/assets/fonts/outfit/Outfit.woff2"
  as="font"
  type="font/woff2"
  crossorigin="anonymous"
>
```

2. More mobile-first workflow in action: I first implemented the recipe page based on mobile layout. Then, on the next larger breakpoint, I add new style based on figma design for that breakpoint, `md:max-inline-154` in this case (card inline size 616px for tablet breakpoint), and another width for the next larger breakpoint (min-[90rem]:max-inline-184, card inline size 736px for desktop breakpoint).

```html
<article
  class="bg-white md:space-y-10 md:rounded-3xl md:p-10 md:max-inline-154
    min-[90rem]:max-inline-184"
>...
```

3. Getting more and more attention to details: I noticed the ordered list and unordered list in Figma are not ordinary html `<ol>` and `<ul>`. There is custom width on the ordered list marker, inline margin for unordered list marker, the bullet point is different size than the browser default, the list goes on. It really took me some time to figure out how to be pixel-perfect for the lists. Basically, I make the list items flex, then the marker is added to the `::before` pseudo-element so I have more control over the styles of the list markers consider the default list `::marker` only allows me to style `font-`, `color`, `content` and pretty much it. With the pseudo element approach, I am able to add margin to the markers.

```html
<ul
  class="space-y-2 *:flex *:items-center *:gap-4 *:before:ms-2
    *:before:me-3 *:before:size-1 *:before:shrink-0
    *:before:rounded-full *:before:bg-rose-800 *:before:content-['']
    [&_strong]:text-preset-4-bold"
> ...

<ol
  class="space-y-2 [counter-reset:step] *:flex *:items-baseline
    *:gap-4 *:[counter-increment:step] *:before:ms-2 *:before:w-4
    *:before:shrink-0 *:before:text-preset-4-bold
    *:before:text-brown-800
    *:before:content-[counter(step)'.'/'list_item'counter(step)]
    [&_strong]:text-preset-4-bold"
> ...
```

4. Styling Table. It is really difficult to style Browser Agent `<table>` to be like the one from the Figma file. I want the accessibility of the table tag but the pixel-perfect style. Luckily, grid helps me achieve that. I am more comfortable styling the grid than the table. I only have to set two columns, some gap, row-rules, and my table already looks really close to the Figma design. With some padding as the final touch, I am really happy with the result. row-rule property has to be used here instead of border because border takes height. In the Figma design, the "bottom-border" of each row is a stroke EXCLUDED from the Auto Layout. In simple words, the height of the strokes are NOT counted towards the height. So, if I use borders instead, the height will be a few pixels off.

```html
<table class="w-full">
  <tbody
    class="grid gap-6 [row-rule:1px_var(--color-stone-150)_solid]
      *:grid *:grid-cols-2 *:gap-4 *:ps-8 *:pe-8 *:text-left
      [&_td]:text-preset-4-bold [&_td]:text-brown-800
      [&_th]:text-preset-4"
  >
    <tr>
      <th scope="row">Calories</th>
      <td>277kcal</td>
    </tr>
    <tr>
      <th scope="row">Carbs</th>
      <td>0g</td>
    </tr>
    <tr>
      <th scope="row">Protein</th>
      <td>20g</td>
    </tr>
    <tr>
      <th scope="row">Fat</th>
      <td>22g</td>
    </tr>
  </tbody>
</table>
```

5. Same as the list markers. I have to make the horizontal rule from scratch instead of using the default `<hr>` because the Figma Auto Layout is, again, excluding strokes. So, I have to figure out how to implement the horizontal rule without taking any height. My approach is again using the `::before` pseudo element. This time, I also make use of absolute position. First, I make an empty, 0 height, full width container with relative position. Value is relative so `::before`, which is set to have absolute position, could have a parent to anchor to. As the absolute element will be moved out of the flow, it doesn't take any height from the document anymore. Then, I give `::before` a 1px border top and move the border up by half of the border width, which is 0.5px, so it is centered vertically, sharing the same space for top-half and bottom-half.

```html
<div
  class="relative before:absolute before:top-[-0.5px] before:left-0
    before:w-full before:border-t before:border-stone-150
    before:content-['']"
></div>
```

### Continued development

During the development of this project, I am aware of repeating code. For example, the custom horizontal rules are written twice, with the same long old Tailwind CSS list of classes showing twice, which already made me feel less maintainable as if I want to change the style of the horizontal rule later on, I have to make sure to change both places. Or else, inconsistency, a.k.a. bugs will be introduced. Also, the `<ul>` is also repeated twice. It got me thinking: it might be a good time to start using React.js to rewrite this challenge, and for the later challenges (And yes, I will start using React.js for the next challenge).

Also, I saw some people suggesting using Biome.js to ease some of my workload from setting up ESLint and Prettier. I will look into it starting next challenge.

### Useful resources

- [W3C HTML Validator](http://validator.w3.org/) - It helps me validate HTML, along with ESLint I am currently using.
- [Variable Font Helper](https://variable-font-helper.web.app/) - It helps me get my variable font files.
- [google-webfonts-helper](https://gwfh.mranftl.com/fonts) - It helps me get my Google Fonts.
- [Squoosh](https://squoosh.app/) - It helps me resize, compress my images, as well as changing the image file types.

## Author

- Website - [My Github](https://github.com/ChauShunWai)
- Frontend Mentor - [@ChauShunWai](https://www.frontendmentor.io/profile/ChauShunWai)
