# Text Input

- Family: `inputs`
- Source: https://designsystem.line.me/LDSG/components/inputs/text-input-en
- Source slug: `/LDSG/components/inputs/text-input-en`

## Summary

A text input is an input component used to enter critical information required to use the service or user information.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_01_b933c4bd90.png)

- Title (Optional)

- Input Container

- Help Text Area (Optional)

- Input Area

- Prefix (Optional)

- Text

- Suffix (Optional)

- Tailing Icon (Optional)

## Element Patterns and Types

| Type | Contained | Outlined | Underlined | | You can select the input container type. |
| --- | --- | --- | --- | --- | --- |
| States | Enabled | Disabled | Error | | You can select the text input state. |
| Typing States | Placeholder | On Focus | On Typing | Typed | You can select the input state of the input area. |
| Title | True | False | | | You can select whether to provide a title. |
| Required | True | False | | | You can select whether to provide the "Required" indication. |
| Help Text Area | True | False | | | You can select whether to provide the help text. |

### Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_02_79ea3bba1e.png)

You can select the input container type. Select and use an input container type that matches the service type well. Contained-type input containers have backgrounds, and you can change the background colors. Outlined input containers have borders, and you can change the border options. Underlined-type input containers have underlines, and you can change the underline properties.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_03_85acd0e359.png)

Three states are provided: Enabled, Disabled, and Error

### Typing States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_04_bfb059796d.png)

Four input states are provided according to the input interactions. The Placeholder state indicates that no user actions have been made. When the text input is selected, the input container changes to the On Focus state, and an Erase icon is provided in the tailing icon area. When one or more characters have been entered, the On Typing state is provided for the input container. When the user has left the input container by selecting another area after completing the input, the input container changes to the Typed state.

### Title

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_05_5992b5bda1.png)

You can select whether to use a title for the text input. It is recommended to use a title.

### Required

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_06_d86145d194.png)

You can select whether the text field is required or optional. For a required field, an asterisk ("*") is displayed on the right side of the title.

### Help Text Area

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_07_15f3e9ebaf.png)

Select whether to provide the help text at the bottom.

##### Help Text Area Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_08_ea1b5ac7fe.png)

Three character counter options are available for the help text area: Help Text Only, Help Text + Character Counter, and Character Counter Only.

## Behavior

### Maximum Case

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_09_d294b7cc27.png)

You can enter an unlimited number of characters in the input field. However, when the maximum number of characters is exceeded, the input filed will change to the Error state and a help text will be displayed at the bottom.

## Usage

## Do / Don't

### Do

Use the same input container types on one screen.

![Do](/static/989c0c2f26933a20e563ef14c5e949d9/text_input_10_72f1c20992.png)

### Don't

Do not use different input container types on one screen.
When the Outlined Contained input fields are used together, they may look like Disabled input containers.

![Don't](/static/26a4e638a341e6553425371ce91afb69/text_input_11_55e7fa6bea.png)

### Do

Use input titles.
Provide example text as the placeholders.

![Do](/static/b9a7daea4e95a4812d4e0e8c8266155b/text_input_12_ed2b11b300.png)

### Don't

Do not use placeholders as input titles.

![Don't](/static/ba8506aa14088cd3219503c26b9eeecf/text_input_13_4a35936180.png)

### Do

If an error occurs, immediately notify the user of it while the user remains in the input field where the error occurred.

![Do](/static/267e4654bcca51bb3c065d6a28c44c2f/text_input_14_e84924484c.png)

### Don't

Do not wait until user input is complete to provide an error notification.
Provide the notification while the user input is being made.

![Don't](/static/322b203dfe6a39dd20a6862827483b22/text_input_15_513d2c9fac.png)

### Do

Provide information about the text input, such as the restrictions, through the help text.

![Do](/static/6df47f7fedc44ef45308cb52dddcdb73/text_input_16_4f2768d9f1.png)

### Don't

Do not provide information about the text input, such as the restrictions through placeholders.

![Don't](/static/69a41e1e1762de069d47b69d01a80a64/text_input_17_90075d33b3.png)

### Do

Provide a keyboard that suits the input format.
If only numbers are required in the input field, allow only number inputs and provide a numeric keypad on mobile devices.

![Do](/static/362e30598a6cc623084f870b722e72db/text_input_18_87e63da336.png)

### Don't

Do not provide keyboards that do not suit the input formats.
Do not provide a text keyboard if only number inputs are required.

![Don't](/static/18092746b5851b90103f9ae32c1b3870/text_input_19_1c5c3aaa04.png)

## Design Specs

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_20_185157565e.png)

| | Value | Description |
| --- | --- | --- |
| 1 | Fixed Height | A fixed height value. The container size cannot be changed without changing the font size. |
| 2 | Fixed Margin | A fixed margin value that cannot be changed. |
| 3 | Auto Height | The height is automatically adjusted according to the text length. |
| 4 | Adjustable Width | Users can freely set the width. / The width (screen width - left and right margins) is provided by default. |
| 5 | Auto Height | The value changes according the height in (3). |

### Resizing Examples

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_21_0ab9f46dfe.png)

| | Case | Description |
| --- | --- | --- |
| 1 | When using one | When one text input will be used in one row, use the screen width after subtracting the left and right margins. |
| 2 | When using two | When two inputs will be used in one row, resize the input fields to fit the screen. / Align the input fields to the grids (space: 12px). |

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_22_180c16b56b.png)

You can freely resize the input fields into any size you want.

## Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_23_e012b92fa5.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Title | Title Text / Typography: Changeable / Default: ldsg-typography-text-m-200 / Color: Changeable / Default: ldsg-color-black / Required Mark (Asterisk) - Optional / Color: Changeable / Default: ldsg-role-color-negative |
| 2 | Input Container | Width: Changeable / Height: Fixed / Contained / Background Color: Changeable / Default: ldsg-color-gray-150 / Border: Unchageable, None / Outlined / Background Color: Unchageable, None / Border Width: Changeable / Default: ldsg-border-100 / Border Color: Changeable / Default: ldsg-color-gray-300 / Underlined / Background Color: Unchageable, None / Border Bottom Width: Changeable / Default: ldsg-border-100 / Border Bottom Color: Changeable / Default: ldsg-color-gray-300 |
| 3 | Help Text | Typography: Changeable / Default: ldsg-typography-text-s-100 / Color: ldsg-color-gray-500 |
| 4 | Input Area | |
| 5 | Prefix | Optional, none by default, Icon can be changed with Laicon icons / Color: Changeable / Default: ldsg-color-black |
| 6 | Text | Typography: Unchangeable / Font Family: system-native / Font Size: 16px / Line-Height: 1.4 / Color: Changeable / Placeholder: ldsg-color-gray-350 / On Typing/Typed: ldsg-color-black |
| 7 | Suffix | Optional, none by default / Color: same with placeholder color |
| 8 | Tailing Icon | Optional, none by default, can be changed with Laicon icons / Color: Changeable / Default: ldsg-color-black |

## Child Elements

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/text_input_24_a6ecdcbd7b.png)

You can change the properties of an input area that is included in a text input. To change the State and Typing State properties, you need to configure the text Input options instead of making the changes with the component.

| Option Name | Options | | | | Description |
| --- | --- | --- | --- | --- | --- |
| States | Enabled | Disabled | | | This option cannot be changed with the input area. |
| Typing States | Placeholder | On Focus | On Typing | Typed | This option cannot be changed with the input area. |
| Prefix | True | False | | | You can select whether to provide a title. |
| Suffix | True | False | | | You can select whether to provide the "Required" indication. |
| Tailing Icon | True | False | | | You can select whether to provide the help text. |
