# Bottom Navigation

- Family: `navigations`
- Source: https://designsystem.line.me/LDSG/components/navigations/bottom-navigation-en
- Source slug: `/LDSG/components/navigations/bottom-navigation-en`

## Summary

A bottom navigation element is placed at the bottom of the screen with buttons to move to other screens.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_navigation_01_6ce45c4573.png)

- Container

- Icon Button

- Icon

- Text (Optional)

## Element Patterns and Types

| Element Pattern | Icon + Text | Icon Only | Slot + Text | Slot |
| --- | --- | --- | --- | --- |
| Number of Items | 3 Column | 4 Column | 5 Column | |
| States | Selected | Enabled | Disabled | |
| iPhone Home Button | True | False | | |

### Element Pattern

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_navigation_02_2dd2f55e24.png)

- Three patterns are available with different icon options: icon+text, text only, and icon only we recommend you use the icon+text pattern.

- Use icon only pattern only for the icons that can be understood intuitively.

- You can use slots to add elements other than those in the specified patterns (e.g., images, graphics).

### Number of Items

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_navigation_03_81f0589a5d.png)

- Three column types are available and it is recommended to use the default types without arbitrarily changing them.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_navigation_04_a37da3e2ed.png)

- Available in three states: selected, enabled, and disabled.

- We recommend you use solid for icons in the selected state and regular for those in the enabled state.

- Use the disabled state color (ldsg-color-disabled-gray, #E4E4E4) for the disabled state regardless of the enabled state color.

### Home Indicator

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_navigation_05_c2384e4129.png)

Select whether to provide home indicator.
Use this option when designing a screen for devices that have the Home indicator (375x812 or larger).

### Badge Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_navigation_06_e82892ad75.png)

You can use the badge option to indicate the update status.
For more information, see the [Badge page](https://designsystem.line.me/LDSG/components/indicators/badge-en).

| Option Name | Description |
| --- | --- |
| None | This option is used by default. |
| Dot Badge | Used when there is an update on the existing menu or service. |
| Number Badge | Used for the features that can count the new updates. / Numbers, 1 to 999, are displayed inside the circular badge. Numbers greater than 999 are shown as '999+.' / The width of the badge container automatically changes depending on the length of the number. |

## Behavior

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/bottom_navigation_35de82646a.gif)

Fixed at the bottom of the screen.
It does not disappear even when the screen is scrolled up/down.

## Usage

## Do / Don't

### Don't

Do not use more than five menus. Bottom navigations do not use a left/right scroll.

![Don't](/static/d9fbe571ada688117b35eba79828f6ec/img_ldsg_components_bottom_navigation_11_824e4e3d91.png)

## Design Specs

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_navigation_09_59a1b5eb6b.png)

| | Value | Description |
| --- | --- | --- |
| 1 | Auto Width | The width is automatically adjusted depending on the screen width. (100% of the screen width) |
| 2 | Auto Height | You cannot change the height yourself. / It is determined depending on the icon and text options. |

### Spacing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_navigation_08_e8a3e07805.png)

Use the same spacing between buttons.
For more information on icons, see the Usage section in Icon Button.

### Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_bottom_navigation_10_6b35614f3e.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Container | Width: Flexible Width, 100% / Height: Auto / Background Color: Changeable / Default: ldsg-color-white |
| 2 | Icon | Iconography: Changeable / Contained: Unchangeable / Outlined: Unchangeable / Size: Unchangeable / Color: Changeable / Default (Selected): ldsg-color-black / Enabled: ldsg-gray-600 / Disabled: ldsg-color-disabled-gray |
| 3 | Text | Typography: Changeable / Size: Unchangeable / Color: Changeable / Default (Selected): ldsg-color-black / Enabled: ldsg-gray-600 / Disabled: ldsg-color-disabled-gray |
