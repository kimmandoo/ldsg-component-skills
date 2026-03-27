# Pulldown Menu

- Family: `overlays`
- Source: https://designsystem.line.me/LDSG/components/overlays/pulldown-menu-en
- Source slug: `/LDSG/components/overlays/pulldown-menu-en`

## Summary

Pull-down menus are used with components, such as pull-down buttons or icon buttons.
Menu options are provided as a list in the top layer.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_01_03240277cb.png)

- Container

- Title (Optional)

- Pulldown List Item

- Left Item (Optional)

- Text

- Divider (Optional)

- Right Item (Optional)

## Element Patterns and Types

| Element Pattern | Text Only | Side Items | Left Item | Right Item | |
| --- | --- | --- | --- | --- | --- |
| States | Enabled | Disabled | | | |
| Title | True (Default) | False | | | |
| Left Item (Left) | Avatar | Icon | Slot | | |
| Right Item (Right) | Arrow | Arrow + Text | Text | Icon | Slot |
| Divider | True | False (Default) | | | |

### Pulldown List Item Patterns

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_02_98b507ea5c.png)

Four patterns are available: Text only, side items, left item, and right item Patterns with icons are easier to recognize than the text-only pattern.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_03_ddaa09d6c4.png)

Four states are available.
The Hover state is used for PC web only.

### Title

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_04_89b9abcd73.png)

You can select whether to provide a title.

### Left Item

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_05_c1dc3706d2.png)

Three types are available.

| Option Name | Description |
| --- | --- |
| Avatar | An avatar is a component used to describe a user, which may be composed of an image or text from the user name. / For more information, see Avatar . |
| Icon | You can customize the icon and the action associated with the icon. / We recommend that you use LAICON. / For more information, see Iconography . |
| Slot | You can use a slot to add elements other than those provided by default (e.g., images, graphics). |

### Right Item

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_06_38e569be1b.png)

Five types are available.

| Option Name | Description |
| --- | --- |
| Arrow | Used as a button to move to another page (e.g., View more button). |
| Arrow + Text | Used as a button to move to another page (e.g., View more button). / A label is used to provide a summary of the information set on the next page. |
| Text | Used as a button to move to another page (e.g., View more button). / A label is used to provide a summary of the information set on the next page. |
| Icon | You can customize the icon and the action associated with the icon. / We recommend that you use LAICON. / For more information, see Iconography . |
| Slot | You can use slots to add elements other than those provided by default (e.g., images, graphics). |

## Behavior

### Open Pulldown Menu List

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/pulldown_07_ffd3b81ff8.gif)

Select the button to open the menus.

### Close Pulldown Menu List

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/pulldown_08_43a4b51fe4.gif)

Tap anywhere outside the pull-down menu to close it.

### Pressed Pulldown Menu List

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/pulldown_09_44bf7adb92.gif)

Press an item to move to the corresponding page.

## Usage

### Mobile

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_10_fbeba70248.png)

Suitable for a list of six items or less.
For greater pop-up heights, we recommend you use the bottom sheet.

## Do / Don't

### Do

Can be used with other types of items.
We recommend you use a divider to make them more easily distinguishable.

![Do](/static/0e0955e6566be4857eef1305a7406985/img_ldsg_components_pulldown_menu_12_603849dfec.png)

### Caution

We do not recommend you use a header when presenting a single list.

![Caution](/static/163704750b6c9588166991aeb386cbfc/img_ldsg_components_pulldown_menu_13_4f3993e1bc.png)

### Don't

Do not use dividers between all items in the list.
In particular, do not use a divider for the item at the bottom.

![Don't](/static/c0e6b4a4f2c6c1f0746408c23235200e/img_ldsg_components_pulldown_menu_14_614335f509.png)

### Don't

Make sure the components do not overlap the button area when they are activated.

![Don't](/static/564c22811da041bd57644badecaf2975/img_ldsg_components_pulldown_menu_15_7186de13e6.png)

## Design Specs

### Mobile

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_16_95133bed18.png)

Place the components at the top/bottom/left/right depending on the location of the button.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_17_c88273dd3c.png)

Place the menu at least 8 pixels away from the starting and ending edges of the screen.
Place the menu 2 to 8 pixels away from the elements that are explained by the menu.

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_18_4caccb9c52.png)

| | Value | Description |
| --- | --- | --- |
| 1 | Adjustable Width | The value does not change regardless of the text length. / Users can freely adjust the width. / The minimum width is 112 px. Be careful not to create a pull-down menu with a width smaller than 112 px. / Provided as default value (Component width - left/right margin: 16). |
| 2 | Fixed Height | Fixed values. You cannot change the height of the container. |
| 3 | Auto Height | The height value is automatically adjusted according to the number of lines in the text. |
| 4 | Fixed Padding | Fixed values. You cannot change the padding values. |
| 5 | Auto Height | Determined depending on the height in ③. / The height should not exceed the device's screen height. / For greater pop-up heights, we recommend you use the bottom sheet. |

## Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_19_ff11b89e4f.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Container | The default value and Included the border. / Width: Fixed / Minimum-width: 112px / Height: Auto / Background Color: Changeable / Default: ldsg-color-white / Border Color: Changeable / Default: ldsg-color-gray-150 |
| 2 | Title | Typography: Unchangeable / Size: Unchangeable / Color: Changeable / Default: ldsg-gray-500 |
| 3 | Left Item | Follows each items' rule below |
| 4 | Right Item | Follows each items' rule below |
| 5 | Divider | Size: Unchangeable / Color: Changeable / Default: ldsg-color-gray-150 |
| 6 | Text | Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-black / Disabled: ldsg-color-disabled-gray |

### Child Items

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_pulldown_menu_20_6ba5141bea.png)

| Element | Properties |
| --- | --- |
| Avatar | Size: Unchangeable |
| Icon | Iconography: Changeable / Size: Unchangeable / Contained: Unchangeable / Outlined: Unchangeable / Color: Changeable / Default: ldsg-color-black / Disabled: ldsg-color-disabled-gray |
| Arrow | Iconography: Unchangeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-gray-600 |
| Arrow + Text | Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-gray-600 / Iconography: Unchangeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-gray-600 |
| Text | Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-gray-600 |
| Slot | Size: Unchangeable |

Customization

| Element | Properties |
| --- | --- |
| Icon | Select one of the LAICON icons. / Users can change the color within the foundation colors provided by the LINE Design System for Global Family Service (LDSG). |
| Typography | Customize within the LDSG Typography. / It is recommended not to change the font size. / Customize within the LDSG foundation colors. |
