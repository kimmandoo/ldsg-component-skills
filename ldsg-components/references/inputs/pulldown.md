# Pulldown

- Family: `inputs`
- Source: https://designsystem.line.me/LDSG/components/inputs/pulldown-en
- Source slug: `/LDSG/components/inputs/pulldown-en`

## Summary

Pulldown allows users to select from multiple options and use space efficiently.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_pulldown_01_735a0bc558.png)

- Title (Optional)

- Input Container

- Help Text Area (Optional)

- Input Area

## Element Patterns and Types

| Option Name | Options | Description | | |
| --- | --- | --- | --- | --- |
| Type | Contained | Outlined | Underlined | Select the input container type. |
| States | Enabled | Disabled | Error | Select the status of text input. |
| Title | True | False | | Select whether or not to provide the title. |
| Required | True | False | | Select whether or not to show the required field mark. |
| Help Text Area | True | False | | Select whether or not to provide help text. |

### Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_pulldown_02_d00398e5b7.png)

You can select the input container type. Select and use an input container type that matches the service type well.
Contained type has a background in the input container and allows you to change the color.
Outlined type has a border in the input container and allows you to change the border options.
Underlined type has an underline and allows you to change the properties of the underline.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_pulldown_03_c3ccfd8b1c.png)

We provide pulldowns in three states: Enabled, Disabled, and Error.

### Title

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_pulldown_04_67b10858c6.png)

You can select whether or not to provide the title of the text input.
We recommend you use the title.

### Required

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_pulldown_05_a36ee0fca4.png)

You can select whether a text field is required or not.
For required fields, an asterisk (*) is added to the right of the title.

### Help Text Area

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_pulldown_06_7ad5e8e876.png)

You can select whether or not to provide help text under the field.

## Usage

## Do / Don't

### Do

Use the same input container type throughout the screen.

![Do](/static/c5fdd4f396ca0469d5cb51b43523ee16/img_ldsg_template_side_dropdown_12_db90de2d41.png)

### Don't

Do not use various input container types on one screen.
When using outlined types and contained types together, containers in a disabled state may look similar.

![Don't](/static/1418a531b802a14e442fd579e9b2df30/img_ldsg_template_side_dropdown_13_fbf68baa2b.png)

### Do

Use the input title.

![Do](/static/2ddf41dca4e1a53f52ae2ce88daa9d58/img_ldsg_template_side_dropdown_14_147cb248a8.png)

### Don't

Do not use placeholders as input titles.

![Don't](/static/3342c6fbcfbe3934f93921aee68d537a/img_ldsg_template_side_dropdown_15_a58ac4b617.png)

### Do

If an error occurs in an input field, inform the user of the error in the input field right away.

![Do](/static/37b3e1140602f45757bff5d558137a6e/img_ldsg_template_side_dropdown_16_c3f3fd6207.png)

### Don't

Informing the user of the input form error only after the user finishes filling out the form is not recommended.
Inform the user of the error while the user is filling out the form.

![Don't](/static/617ed59d383768d5fdd65f2cc5c20e50/img_ldsg_template_side_dropdown_17_3f8d22516e.png)

## Design Specs

### Placement

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_pulldown_07_c11eead659.png)

| | Value | Description |
| --- | --- | --- |
| 1 | Fixed Height | Fixed values / You cannot change the size of the container without changing the font size |
| 2 | Fixed Margin | Fixed values / You cannot change the margins |
| 3 | Auto Height | Determined automatically depending on the length of the text |
| 4 | Adjustable Width | You can change the width / The default value is set as "screen width - left and right margins" |
| 5 | Auto Height | Determined depending on the text height (3) |

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_pulldown_08_9bdc9e3cd3.png)

| Case 1 : One text input | Case 2 : Two text inputs |
| --- | --- |
| When using one text input in a row, use the default width. ("screen width - left and right margins) | When using two text inputs in a row, adjust their size. / Resize the inputs to fit the grid. (Space: 12px) |

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_pulldown_09_d536cd6af3.png)

You can resize and customize the width.

### Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_pulldown_10_1de9b71336.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Title | Title Text / Typography: Changeable / Default: ldsg-typography-text-m-200 / Color: Changeable / Default: ldsg-color-black / Required (Asterisk) - Optional / Color: Changeable / Default: ldsg-role-color-negative |
| 2 | Input Container | Common / Width: Changeable / Height: Fixed / Contained / Background Color: Changeable / Default: ldsg-color-gray-150 / Border: Unchageable, None / Outlined / Background Color: Unchageable, None / Border Width: Changeable / Default: ldsg-border-100 / Border Color: Changeable / Default: ldsg-color-gray-300 / Underlined / Background Color: Unchageable, None / Border Bottom Width: Changeable / Default: ldsg-border-100 / Border Bottom Color: Changeable / Default: ldsg-color-gray-300 |
| 3 | Help Text | Typography: Changeable / Default: ldsg-typography-text-s-100 / Color: ldsg-color-gray-500 |
| 4 | Input Area | Icon: Unchangeable / Color: Changeable / Default: ldsg-color-black |
| 5 | Text | Typography: Unchangeable / Font-Family: system-native / Font-Size: 16px / Line-Height: 1.4 / Color: Changeable / Placeholder: ldsg-color-gray-350 / On Typing/Typed: ldsg-color-black |
| 6 | Chevron Down Icon | Icon: Unchangeable / Color: Changeable / Default: ldsg-color-black |
