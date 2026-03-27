# Popup

- Family: `overlays`
- Source: https://designsystem.line.me/LDSG/components/overlays/popup-en
- Source slug: `/LDSG/components/overlays/popup-en`

## Summary

A pop-up is a component used to give important feedback to a user's specific action or to receive user confirmation.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_01_cba2574674.png)

- Image Area (Optional)

- Close Button (Optional)

- Title (Optional)

- Description (Optional)

- Additional Item Area (Optional)

- Button Area (Optional)

## Element Patterns and Types

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_02_7492eabd69.png)

Depending on the pattern of the element, we provide four pop-ups: Text Pop-up, Avatar Pop-up, Image Pop-up, and Full Image Pop-up.

| Element Pattern | Description |
| --- | --- |
| Text Popup | A basic alert pop-up. / Used when user confirmation is important. |
| Avatar Popup | A pop-up with an avatar image. / Mostly used to add an OA account. |
| Image Popup | A pop-up that can use images, titles, and text with two different ratios together to give feedback on the results of the action or receive confirmation. / Image ratios: Horizontal 4:3 and 16:9 |
| Promotion Popup | A pop-up that provides all areas other than the button area as an image. / Mostly used for advertisement images. / There are four image ratios: Horizontal 4:3, Horizontal 16:9, 1:1, and Vertical 4:3 |

### Child Elements

##### Header

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_04_cdce1d5b19.png)

You can use a close icon button in the header area.
Be careful when using the close icon button since it makes it difficult to close the pop-up.
You can also change the color of the close button if necessary.

##### Image Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_03_81854ac685.png)

Choose from four different image ratios: Vertical 4:3 and 1:1 can only be used for the promotion pop-ups.
We recommend you follow the guidelines included in the library file when creating an image file.

| Patterns | Horizontal 16:9 | Horizontal 4:3 | 1:1 | Vertical 4:3 |
| --- | --- | --- | --- | --- |
| Image Popup | O | O | X | X |
| Promotion Popup | O | O | O | O |

##### Title & Description

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_05_029d289815.png)

The title and description are available in two sizes.
The default size is medium.
Use the large size if the title needs to be emphasized.

##### Additional Items

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_06_d8baa70383.png)

In addition to basic elements, such as images, text, and buttons, you can also use additional elements in the pop-up.
Each additional element will work as expected.

##### Button Area

You can select and use vertical and horizontal buttons in the button area.
Vertical buttons have more visibility.
We recommend you use vertical buttons when your pop-up contains a lot of content.
For simple pop-ups, we recommend you use horizontal buttons instead.

##### Vertical Buttons

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_07_e84bb62ab0.png)

| Element Pattern | Description |
| --- | --- |
| Primary Button Only | Used when it requires only one action, such as a simple confirmation. |
| Primary + Outlined Button | Used to emphasize the secondary action. |
| Primary + Ghost Button | Used when you want to use two buttons while emphasizing the primary button. |
| Primary + Secondary + Tertiary Button | Using three buttons is not recommended. Use them only if necessary. |

##### Horizontal Buttons

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_08_1a65dcfa8c.png)

| Element Pattern | Description |
| --- | --- |
| Primary Button Only | Used when it requires only one action, such as a simple confirmation. |
| Ghost Primary + Secondary | Used when you have two options and it is not necessary to emphasize the primary action. |
| Contained Primary + Secondary | Used when you have two options and it is necessary to emphasize the primary action. |

## Behavior

### Appear / Disappear

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_09_c06d0fb9c3.gif)

### Scroll Area

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_10_c00d331bb3.png)

If the content is longer than the maximum height or the set height, the top area automatically becomes the scroll area.

##### Examples of Scrolling with Additional Items

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_11_0a715de654.png)

## Design Specs

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_12_1b08da23f4.png)

| | Element | Description |
| --- | --- | --- |
| 1 | Fixed Width | Fixed Width: 288px / Width cannot be changed. |
| 2 | Auto Height | Height cannot be changed. / It is determined depending on the content and image ratio. / The maximum height is 504px. / Be careful not to exceed it. / When using LIFF, a pop-up of 472px or higher may overlap the LIFF close button on a small device, such as iPhone SE. / If the pop-up height exceeds the maximum height, the top area is scrolled. / For greater pop-up heights, we recommend you use the bottom sheet. |

### Placement

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_13_b43dbc81d5.png)

Pop-ups are placed in the middle of the device by default.
The left and right margins (x-axis values) cannot be changed.
The up and down margins can be changed.

### Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_14_72b4904d33.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Container | Width: Fixed, 288px / Height: Auto / Max-height: 504px / Background Color: Changeable / Default: ldsg-color-white |
| 2 | Close Button (Optional) | Color: Changeable / Default: ldsg-color-gray-900 |
| 3 | Image Area | Background Fill: Changeable / Default: None / Provided Size / 16:9 - W 288px, H 162px / 4:3 - W 288px, H 162px / 1:1 - W 288px, H 288px / 3:4 - W 288px, H 384px |
| 4 | Title | Medium (Default) / Font: Unchangeable / Value: ldsg-typography-title-m-200 / Color: Changeable / Default: ldsg-color-black / Large / Font: Unchangeable / Value: ldsg-typography-title-l-200 / Color: Changeable / Default: ldsg-color-black |
| 5 | Description | Medium (Default) / Font: Unchangeable / Value: ldsg-text-s-100 / Color: Changeable / Default: ldsg-gray-500 / Large / Font: Unchangeable / Value: ldsg-text-m-100 / Color: Changeable / Default: ldsg-gray-500 |
| 6 | Additional Items | Follows each items rule below |
| 7 | Button Area | Follows Button Rules |

### Additional Items

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_popup_15_02bf6edf1b.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Page Indicator | Follows page indicator rule. (TBD) |
| 2 | Link Text | Color: Unchangeable / Default: ldsg-color-role-link / Font: Changeable / Default: ldsg-text-xs-100 |
| 3 | Checkbox | Follows the Checkbox Rule. / Font: Changeable / Default: ldsg-typography-text-s-100 / Font Color: Changeable / Default: ldsg-color-black / Number of Checkbox List |
