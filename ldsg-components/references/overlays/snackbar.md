# Snackbar

- Family: `overlays`
- Source: https://designsystem.line.me/LDSG/components/overlays/snackbar-en
- Source slug: `/LDSG/components/overlays/snackbar-en`

## Summary

Snackbar is usually placed at the bottom of the screen and provides temporary feedback on user actions.
The entire container acts as a link or an action can be provided as well. Snackbar is used as feedback requiring less attention compared to pop-ups.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_01_0946a5a6f3.png)

- Container

- Left Item (Optional)

- Title (Optional)

- Description (Optional)

- Right Item (Optional)

## Element Patterns and Type

| Title | True (Default) | False | | | | Include a title or not |
| --- | --- | --- | --- | --- | --- | --- |
| Description | True (Default) | False | | | | Include a description or not |
| Left Item | Avatar | Service | Icon | Slot | None (Default) | Select a type |
| Right Item | Action Button (Default) | Arrow | | | | Select a type |

### Title

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_02_315fde50ad.png)

Select whether to include a title or not.
Title is included by default.

### Description

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_03_8aba2b3598.png)

Select whether to include a description or not.
Description is included by default.

### Left Item

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_04_8534c53900.png)

Select one from five types as per need.
None is set as default.

| Option Name | Description |
| --- | --- |
| Avatar | Component to represent a user with an image or username. / Refer to the avatar for more information. |
| Service | Use a service-related image. |
| Icon | Icons can be changed, and a specific or arbitrary action can be assigned. / LAICON is recommended. Refer to the iconography for more information |
| Slot | Slot is used to add an image or graphic element in addition to provided types. |
| None | Do not use the left item. |

### Right Item

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_05_2725b79da0.png)

Select one from three types. Action button is set as default.

| Option Name | Description |
| --- | --- |
| Action Button | Confirm or execute a user action. / Refer to the action button for more information. |
| Arrow | Button to move to another page such as read more. |
| None | Do not use the right item. |

## Behavior

### Appear

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_06_42c80600ac.gif)

Come up from the bottom of the screen after user action.

### Disappear

##### Auto Disappear (Default)

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_07_9aaead678e.gif)

Disappear after 3 seconds without user action. The waiting time can be selected between 4 and 10 seconds.

##### Dismissed by User Action

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_08_8cd638932d.gif)

Immediately disappear with user action. Refer to the Dismiss Touchable Area below for the area of touch.

##### Dismiss Touchable Area

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_09_c24ab54b6a.png)

- With a button, the button and area excluding the margin between text are defined as touchable area.

- Without a button, the entire area is defined as touchable area.

## Usage

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_10_b1474fc819.png)

- Message for users can be included in the text area.

- Recommended to allow up to 1 line for the title and 2 lines for the description.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_11_7a7b53d7bd.png)

- Left item related to the message can be used, but the area does not provide a specific feature or act as a button.

- Use the message area to provide a guide for user action and move to the related page when tapping the snackbar.

- Recommended to use an icon relevant to the message.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_12_74ec996302.png)

- Provide an action button on the right with a text button or icon.

- The entire snackbar acts as a link when no action button is added.
Provide simple feedback information and allow users to move to a relevant page.

## Do / Don't

### Do

Use it instead of a pop-up for simple feedback to user action.

![Do](/static/32a49b7ead2d6a54010b1b27829173dd/img_ldsg_components_snackbar_20_029699dc33.png)

### Don't

Don't use a pop-up for simple notice.

![Don't](/static/f46076c9dfb56baa3c8e157cf48285fb/img_ldsg_components_snackbar_21_cb3840da55.png)

### Do

Recommended to give a margin of 16 px from the safe area.

![Do](/static/f087f974c10c4fcb22aae92e0fcbb5fd/img_ldsg_components_snackbar_22_2f86b458a0.png)

### Don't

Don't interrupt the safe area in case of components with the safe area such as iPhone X+.
As for iPhone X, use 34 pt as home indicator section.

![Don't](/static/3d25e7740cc5801b9c3c40259866de45/img_ldsg_components_snackbar_23_26b846d53a.png)

### Do

Give a margin of at least 16 px from the bottom of the screen.

![Do](/static/4d5048c4c1a492cd1aa880c5d7060ccf/img_ldsg_components_snackbar_24_9658694670.png)

### Don't

Don't provide it without a margin from the bottom.

![Don't](/static/2a7d0166fde7e34481ceae6b32a8614d/img_ldsg_components_snackbar_25_7cfc1925ff.png)

### Do

Give a margin from the bottom navigation.
Allow a margin of at least 16 px.

![Do](/static/52a00b59c34e2a09b2e4a85add4038da/img_ldsg_components_snackbar_26_7b7b6762fa.png)

### Don't

Don't interrupt the bottom navigation area.

![Don't](/static/59201abde9a7dcc555764e0c4bc3b0f1/img_ldsg_components_snackbar_27_cc67df5a9f.png)

### Don't

Don't use two or more snackbars at the same time.
When two or more snackbars are called, the second snackbar should appear after the first snackbar disappears.

![Don't](/static/881924bc473aa75a3f8f4d170e63700e/img_ldsg_components_snackbar_28_2fcd9c07b4.png)

## Design Specs

### Placement

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_13_733355fe6f.png)

| Value | Description |
| --- | --- |
| Bottom | Changeable / Default: 16px |

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_14_e303e6dec6.png)

| | Value | Description |
| --- | --- | --- |
| 1 | Flexible Width | Width is adjusted based on the width of the screen. (i. e. 100% of the screen width) |
| 2 | Auto Height | Height is automatically adjusted based on the number of text lines. |
| 3 | Title | Fixed padding cannot be changed. |

##### Example 1. The Height Value Changes Depending on The Length of The Description Text

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_15_6c69d181ef.png)

##### Example 2. The Text Area and Text Area Size Change Depending on The Length of The Button Label

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_16_8717d9ffc7.png)

##### Example 3. Change Text Area width According to Snack Bar Width Size

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_17_ef1b017f0f.png)

### Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_18_b539e60600.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Container | Background: Unchangeable / Size: Unchangeable / Color: Unchangeable / Default: ldsg-opacity-black-85 |
| 2 | Left Item | Follows each items rule below. |
| 3 | Title | Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-white |
| 4 | Description | Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-opacity-white-40 / Only Description: ldsg-color-white |
| 5 | Right Item | Follows each items rule below. |

##### Options

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_snackbar_19_6f170a9697.png)

| Element | Properties |
| --- | --- |
| Avatar | Size: Unchangeable |
| Service | Size: Unchangeable |
| Icon | Iconography: Changeable / Contained: Unchangeable / Outlined: Unchangeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-gray-350 |
| Slot | Size: Unchangeable |
| Action Button | Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-brand-primary |
| Arrow | Iconography: Unchangeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-gray-350 |
