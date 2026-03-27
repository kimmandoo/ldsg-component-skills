# Page Controller

- Family: `indicators`
- Source: https://designsystem.line.me/LDSG/components/indicators/page-controller-en
- Source slug: `/LDSG/components/indicators/page-controller-en`

## Summary

Page controllers are mostly used to browse pages on a desktop.
You can select a page number to go to the corresponding page or switch pages by selecting the Previous or Next buttons.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_page_controller_01_a2554c039c.png)

- Previous / Next Button

- Page Number

- Truncation

## Element Patterns and Types

| Device Size | S(Mobile) | L(Desktop) | |
| --- | --- | --- | --- |
| Number of Items | Default | Max | |
| Selected Item | First | Middle | Last |

### Device Size

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_page_controller_02_0caeb7fc07.png)

- We recommend you use Size S on mobile.
You can display up to seven pages.

- We recommend you use Size L on desktop. Do not use Size L on mobile.
You can display up to 14 pages.

- In both sizes, if it exceeds the maximum number of pages that can be displayed, replace the number of the second page or the page before the last page with a truncation symbol.

## Behavior

### Interaction States

##### Selected Item

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_page_controller_02_a6fd00653e.png)

| Normal | |
| --- | --- |
| Hover | Background Color: Opacity 70% |
| Pressed | Background Color: Opacity 50% |

##### Unselected Item, Previous/Next Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_page_controller_03_d4912916b8.png)

| Normal | |
| --- | --- |
| Hover | Background Color: Gray 150 (ldsg-color-gray-150) |
| Pressed | Background Color: Gray 200 (ldsg-color-gray-200) |

### Interaction

##### Selecting Page Number

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/page_controller_05_39fd3867ca.gif)

- When you select a page, the content area shows the selected page.

- When a truncation symbol is provided, if you select the last page, you'll be moved to the selected page and the second page number will be replaced with a truncation symbol.

- If you select a number in the middle, the number of the second page and the page before the last page will be replaced with a truncation symbol.

##### Selecting Previous / Next Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/page_controller_06_a1d6621d6f.gif)

- By selecting the Previous/Next button, you can navigate one page at a time.

- A truncation symbol is used in the same way as in the Selection Page Number section, depending on the number of pages.

## Usage

Page controllers are mostly used on desktop web pages.
Avoid using them on mobile pages unless you have a specific purpose.
On mobile, we recommend you use infinite scroll instead of the page controller.
Using a page controller on mobile is allowed in the following cases:

- If the page needs to be branched for business purposes.

- When a user needs to navigate pages for a specific purpose.

- If the user needs to be able to estimate the total amount of content.

- When there is other content at the bottom of the scroll area and it is difficult to access the bottom if you use infinite scroll.

Examples of Cases Where Page Needs to be Branched for Business Purposes

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_page_controller_07_81d96346f1.png)

You can branch the page to make the top banner or featured products more visible.

## Design Specs

### Resizing

If the number of pages is reduced to the minimum, two page numbers are displayed and the horizontal size is also reduced.
The maximum size is different for mobile and desktop.

##### Mobile

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_page_controller_08_586db3c5e2.png)

The maximum number of page numbers on mobile is 7, including the truncation symbol.
The width of the component cannot be increased to provide more than 7 page numbers.

##### Desktop

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_page_controller_09_2bc9bb3a47.png)

The maximum number of page numbers on desktop is 14, including the truncation symbol.
The width of the component cannot be increased to provide more than 14 page numbers.

### Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_page_controller_11_0a3acc44e7.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Previous/Next Button | Enabled / Color: Changeable / Default: Gray 700 (ldsg-color-gray-700) / Disabled / Color: Unchangeable / Default: Disabled Gray (ldsg-color-disabled) |
| 2 | Page Number | Container / Border Radius: Changeable / Default: 5px (ldsg-radius-200) / Background Color / Selected: Changeable / Default: Gray 900 (ldsg-color-gray-900) / Unselected: Changeable / Default: Transparent / Hover: Changeable / Default: ldsg-color-gray-150 / Pressed: Changeable / Default: ldsg-color-gray-200 / Text / Selected / Font: Changeable / Default: Text M Bold (ldsg-typography-text-m-200) / Color: Changeable / Default : White (ldsg-color-white) / Unselected / Font: Changeable / Default: Text M Regular (ldsg-typography-text-m-100) / Color: Changeable / Default: Gray 700 (ldsg-color-gray-700) |
| 3 | Truncation | Same as ② Page Number > Unselected properties |
