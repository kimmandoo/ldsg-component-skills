# Side Drawer

- Family: `navigations`
- Source: https://designsystem.line.me/LDSG/components/navigations/side-drawer-en
- Source slug: `/LDSG/components/navigations/side-drawer-en`

## Summary

Side Drawer provides users with an access to their desired destination within the entire page.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_side_drawer_01_ad6751aa2d.png)

- Header (Optional)

- Container

- Dimmer

- Divider (Optional)

- Active Area (Optional)

- Inactive Area

- Footer (Optional)

## Element Patterns and Types

| Avatar | True | False |
| --- | --- | --- |

### Avatar

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_side_drawer_02_f5aa766fdc.png)

Two types of Side Drawers are available: Side Drawer with Avatar and Side Drawer without Avatar.
In order to increase the visibility of menu items, they must be provided in the "Icon + Text" form, and in some cases, the footer and dividers for each menu item can be omitted.

### Child Elements

##### Basic List

Use a Basic List for the side drawer's menus.
For more information, refer to Element Patterns and Types in the Basic List page.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_side_drawer_03_01_173ab251b9.png)

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_side_drawer_03_02_64e0bd9935.png)

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_side_drawer_03_03_db5ab7d7bf.png)

##### Footer

Use a Basic List for the side drawer's menus.
For more information, refer to [Element Patterns and Types in the Footer](https://designsystem.line.me/LDSG/components/navigations/footer-en).

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_side_drawer_04_50b1e8560e.png)

## Behavior

### Opening

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_side_drawer_05_5790accb52.gif)

You can open a side drawer using a burger menu icon.

### Closing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_side_drawer_06_fc7d3b314d.gif)

Tap the dimmer or swipe the side drawer to close the open side drawer.

### Scrolling

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_side_drawer_07_c51187b348.gif)

If you can't see all of the items in the Above the Fold because there are many items in the side drawer, you scroll vertically and display menus.

## Usage

## Icon + Text or Text Only

### Do

Select from "Icon + Text" and "Text" for the list.

![Do](/static/d6237301d017de7b09c9764b694aa424/img_ldsg_template_side_drawer_08_8c8bf1b310.png)

### Don't

Do not use "Icon + Text" and "Text" types together on the same level of list.

![Don't](/static/82de682265da735eb8a76a21f8220f8e/img_ldsg_template_side_drawer_09_0b5a9efba3.png)

## Nasted Menus

### Do

In some cases, you can create menus with multiple levels.

![Do](/static/3f70065048183f97fac6848c116dbb78/img_ldsg_template_side_drawer_10_7cd17a3da4.png)

### Caution

Do not create menus with three or more levels.

![Caution](/static/df136beea16beab27e376d41bce841a4/img_ldsg_template_side_drawer_11_efb20c4a04.png)

## Design Specs

### Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_side_drawer_01_fc48c2fb02.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Header (Optional) | Width: Changeable (Max 80%) / You can increase the width by up to 80%. / Default Screen Width: 280px (Max 300px) / Height: Fixed / Avatar / Element Pattern: Changeable / Size: Changeable / Badge: Changeable / Outline: Changeable / Title Text / Font: Changeable / Default: ldsg-typography-en-title-m-200 / Sub Text / Font: Changeable / Default: ldsg-typography-en-text-xs-100 / Color: Changeable / Default: ldsg-typography-en-text-xs-100 |
| 2 | Container | Width: Changeable / You can increase the width by up to 80%. / Default Screen Width: 280px (Max 300px) / Height: Auto / Color: Changeable / Default: $ldsg-color-white |
| 3 | Dimmer | Width: Fixed / Default: 240px / Height: Fixed / Color: Changeable / Default: ldsg-opacity-black-40 |
| 4 | Divider (Optional) | Width: Changeable / Default: 280px / Height: Fixed / Color: Changeable / Default: ldsg-color-gray-150 |
| 5 | Active Area (Optional) | Icon: Changeable / Type: Solid / Color: Changeable / Default: ldsg-color-black / Font: Changeable / Default: ldsg-typography-en-text-m-100 / Color: Changeable / Default: ldsg-color-gray-900 / Container / Color: Changeable / Default: ldsg-color-gray-150 |
| 6 | Inactive Area | Icon: Changeable / Type: Solid / Color: Changeable / Default: ldsg-color-black / Font: Changeable / Default: ldsg-typography-en-title-m-100 / Color: Changeable / Default: ldsg-color-gray-900 |
| 7 | Footer (Optional) | Width: Changeable / You can increase the width by up to 80%. / Default Screen Width: 280px (Max 300px) / Height: Fixed / Font: Changeable / Default: ldsg-typography-en-title-xs-100 / Color: ldsg-color-gray-500 / Social Icon: Changeable / Default / Type: Ghost / Size: Medium |
