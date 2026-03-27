# Page Indicator

- Family: `indicators`
- Source: https://designsystem.line.me/LDSG/components/indicators/page-indicator-en
- Source slug: `/LDSG/components/indicators/page-indicator-en`

## Summary

A page indicator shows the total amount of pages and the current page using numbers or dots.
Two page indicator types are available: Dot page indicators and number page indicators.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_page_indicator_01_bd2ea144ee.png)

- Activated Dot

- Inactive Dot

- Container

- Current Page

- Total Page

## Element Patterns and Types

- Choose either the dot page indicators or number page indicators, or use them together.

- When using dot page indicators, the number of dots varies depending on the number of pages.

## Behavior

### Dot Page Indicator

##### Under 5 Pages

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/page_indicator_05_a664fa4507.gif)

If there are fewer than five pages, the number of dots will be the same as the number of pages.

##### Over 6 Pages

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/page_indicator_06_a86c595f14.gif)

If there are more than six pages, the number of dots will be less than the number of pages.
The dot size changes when the user moves to another page.

### Number Page Indicator

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/page_indicator_07_b658064014.gif)

The current page number changes when the user moves to another page.

## Usage

### Dot Page Indicator

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_page_indicator_06_71e53c5a82.png)

- Suitable for content-oriented images where the information in the content is more important than the total page count information.

- You can also use this indicator for image feeds.

### Number Page Indicator

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_page_indicator_07_53fb89c6fb.png)

- Suitable for images requiring high user involvement where it is necessary to clearly provide the page information.

- Because this type of indicator displays the current page and the total pages, it is easier to recognize the total amount of content compared to the dot page indicator type.

- You can use it for thumbnails in product details pages in shopping mall websites where detailed image information needs to be provided for the user.

## Do / Don't

### Do

Place the information, such as pages and images, in a way that makes them clearly visible.
Make sure the page indicator does not interfere with the content.

![Do](/static/479070597901c5553e73cef8a80f5322/img_ldsg_components_page_indicator_08_ba9158a288.png)

### Caution

Number page indicators and dot page indicators can be used together.
In this case, set a specific rule to display number page indicators only when conditions are met.

![Caution](/static/b1ba4de559809685232398ed888937e4/img_ldsg_components_page_indicator_09_bb7e7c7c4d.png)

## Design Specs

### Placement

##### Dot Indicator

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_page_indicator_10_4f05c59f57.png)

You can place the indicator inside or outside the content.
We recommend you leave a margin of 16 px when placing it outside the image and 12 px when using it inside the image.
You can change the margin if necessary.

##### Number Indicator

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_page_indicator_11_a9305992bc.png)

Place the indicator at the top of the content.
We recommend you leave a margin of 12 px.
You can change the margin if necessary.

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_page_indicator_12_46d8dc4467.png)

| | Value | Description |
| --- | --- | --- |
| 1 | Auto Width | Dot : The width is automatically adjusted according to the number of dots. / Number : The width of the container is automatically adjusted according to the number of digits. |
| 2 | Fixed Height | You cannot change the height of the container, since it is a fixed value. |

### Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_page_indicator_13_c9d1d0ac13.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Dot | Size / S (Default): 5px / L: 7px / Color: Changeable / Active: ldsg-gray-800 / Inactive: ldsg-gray-300 |
| 2 | Number Page Indicator Container | Background: Changeable / Default: ldsg-opacity-black-40 / Width: Unchageable, Auto Width / Height: Undhageable, Auto Height / Border: Unchangeable, ldsg-opacity-white-10 |
| 3 | Page Number | Typography: Changeable / Height / S (Default): 18px / L: 22px / Width: Unchageable, Auto Width / Color: Changeable / Default / Active: ldsg-color-white / Inactive: ldsg-opacity-white-50 |
