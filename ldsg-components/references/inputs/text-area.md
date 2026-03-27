# Text Area

- Family: `inputs`
- Source: https://designsystem.line.me/LDSG/components/inputs/text-area-en
- Source slug: `/LDSG/components/inputs/text-area-en`

## Summary

A text area is an input component that is used to allow text input with two or more lines.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_area_01_58c7a23d1d.png)

- Title (Optional)

- Text

- Container

- Help Text Area (Optional)

- Character Counter (Optional)

## Element Patterns and Types

| Type | Outlined | Contained | | |
| --- | --- | --- | --- | --- |
| States | Enabled | Disabled | Error | |
| Typing States | Placeholder | On Focus | On Typing | Typed |
| Title | True | False | | |
| Required | True | False | | |
| Help Text Area | True | False | | |

### Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_area_02_d46788b31d.png)

Two container types are provided; the Outlined type has an outline and the Contained type is filled with a color.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_area_03_a1189e7403.png)

A text area is an input component that is used to allow text input with two or more lines.

### Typing States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_area_04_3901adf185.png)

| Typing States | Description | Enabled | Disabled | Error |
| --- | --- | --- | --- | --- |
| Placeholder | Default state without an input. | O | O | O |
| On Focus | Selected state before an input. | O | X | O |
| On Typing | One ore more characters are being input. | O | X | O |
| Typed | The user has left the text area after completing the input. | O | O | O |

### Title

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_area_05_2e63303b4e.png)

You can select whether to provide a title.

### Help Text Area

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_area_06_f9607bb3f9.png)

You can select whether to provide the help text at the bottom.

##### Text Area Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_area_07_2d1ca3e8a8.png)

Three character counter options are available for the help text area: Help Text Only, Help Text + Character Counter, and Character Counter Only.

## Behavior

### Scroll

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_area_09_368bf6747b.png)

A scroll bar is displayed when the number of lines in a text exceeds the specified area. When the line breaks, the previous line scrolls up on the screen.

### Exceed Maximum Characters

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_area_10_62bacd2fb9.png)

When the specified number of characters is exceeded, an error message is displayed in the help text area even if the input is still available.

## Usage

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_area_11_b2f1cc21bb.png)

It is recommended to use the text area when the text will have two or more lines.

## Design Specs

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_area_12_d15b8cd9d0.png)

| | Element | Description |
| --- | --- | --- |
| 1 | Title Area Height | Auto Height / Font size of the title. The height changes according to the option set with 1-1 Padding. |
| 1-1 | Title Area Padding | Adjustable Padding / Users can freely adjust the padding. |
| 2 | Help Text Area Height | Adjustable Height / Users can adjust the height. / Min: 62 / Max: 207 (Default) |
| 3 | Help Text Area | Auto Height / Font size of the help text. The height is adjusted according to the option set with 3-1 Padding. |
| 3-1 | Help Text Padding | Adjustable Padding / Users can adjust the height. |
| 4 | Margin between | Fixed Margin / Users can change the value. |
| 5 | Adjustable Width | Users can freely set the width. / The width (screen width - left and right margins) is provided by default. |

### Styles

| | Element | Description |
| --- | --- | --- |
| 1 | Title | Font: Changeable / Default: ldsg-typography-text-m-200 / Color: Changeable / Default: ldsg-color-black |
| 2 | Text | Font: Unchangeable / Font Family: Device Native Font / Font Size: 16px / Line Height: 1.4 |
| 3 | Container | Fill: Unchageable |
| 4 | Help Text | Font: Changeable / Defualt: ldsg-typography-text-s-100 / Color: Changeable / Default: ldsg-color-gray-500 |
| 5 | Word Counter | Font: Unchangeable / Default: ldsg-typography-text-s-100 / Color: Changeable / Default: ldsg-color-gray-400 |
