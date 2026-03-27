# Stepper

- Family: `inputs`
- Source: https://designsystem.line.me/LDSG/components/inputs/stepper-en
- Source slug: `/LDSG/components/inputs/stepper-en`

## Summary

A stepper is a component used to increase or decrease the value. It provides plus and minus buttons to increase and decrease the value.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/input_stepper_01_6f050cbc87.png)

- Left Button

- Text Field

- Right Button

## Element Patterns and Types

| Size | S (32) | M (46) |
| --- | --- | --- |
| State (Left) | Enabled | Disabled |
| State (Right) | Enabled | Disabled |

### Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/input_stepper_02_90559a5c0f.png)

The Contained and Outlined types are provided according to the container properties.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/input_stepper_03_6bad1b60ea.png)

You can set the left or right buttons or both of the buttons area as Disabled.

### Size

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/input_stepper_04_e63dd5fce9.png)

Small and Medium sizes are provided.

## Behavior

### Decrease and Increase Value

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/input_stepper_04_1ab669af70.gif)

You can select the plus button on the right to increase the value or the minus button on the left to decrease the value. The minus button will be disabled when the minimum value has been selected.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/input_stepper_05_7b8b4bf2a2.gif)

You can select the increment (decrement) with the option.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/input_stepper_06_fadd86bd1b.gif)

You can select the text field area to manually enter a value.

## Usage

## Do / Don't

### Do

When using a stepper on a list, adjust the space considering the touch area.

![Do](/static/46c0c8a4c78543452f8fd70a6c902d4d/input_stepper_08_57652f199b.png)

### Don't

When using a stepper on a list, ensure that the stepper is not located close to another stepper.

![Don't](/static/d70235adf6cb649e1416a4e4cce6e199/input_stepper_09_6adc95be20.png)

### Do

Set a value with the highest possibility to be selected as the default value.

![Do](/static/b528586f1e1b2f009beb910c0d9f20ee/input_stepper_10_e61ff0a055.png)

### Don't

Do not use decimal points with steppers.

![Don't](/static/e63b05623aa37df99a1f3b8894d0e89d/input_stepper_11_d817578834.png)

### Do

Consider using a slider if the selection range is wide.

![Do](/static/0be9944ffeef35a3d3b17d772bdc9567/input_stepper_12_20ddc33bce.png)

### Don't

Do not use a stepper if the selection range is wide.

![Don't](/static/86ed0b089f624eb284932140fd96b835/input_stepper_13_8559b8b614.png)

### Do

Use a stepper only when the increment (decrement) is expected to be small.

![Do](/static/f9a93966fa5b97313edbefbe495b3b67/img_ldsg_components_stepper_14_ce8fcc4b75.png)

### Caution

Avoid use of a dropdown menu when the increment (decrement) is expected to be small.
Use a stepper instead.

![Caution](/static/273da937fe269452e1cca1084a00e7a1/img_ldsg_components_stepper_15_fedc790d95.png)

## Design Specs

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/input_stepper_16_c858244794.png)

| | Element | Description |
| --- | --- | --- |
| 1 | Stepper Height | Fixed Margin |
| 2 | Left Button Area | Fixed Margin |
| 3 | Text Area | Adjustable Width |
| 4 | Right Button Area | Fixed Margin |

### Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/input_stepper_17_1a45649da5.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Left Icon | Fill: Changeable / Default / Enabled: ldsg-color-black / Disabled: ldsg-color-disabled-gray / Size: Unchangeable |
| 2 | Text Filed | Typography: Changeable / Default: ldsg-typography-title-s-100 / Color: Changeable / Default / Enabled: ldsg-color-black / Disabled: ldsg-color-disabled-gray |
| 3 | Right Icon | Fill: Changeable / Default / Enabled: ldsg-color-black / Disabled: ldsg-color-disabled-gray / Size: Unchangeable |
