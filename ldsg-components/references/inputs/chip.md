# Chip

- Family: `inputs`
- Source: https://designsystem.line.me/LDSG/components/inputs/chip-en
- Source slug: `/LDSG/components/inputs/chip-en`

## Summary

Chips are components that allow users to make single or multiple selections from multiple items.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/chips_01_36d892a02d.png)

- Left Icon (Optional)

- Text Label

- Right Icon (Optional)

- Container

## Element Patterns and Types

| Element Pattern | Text Only | Side Icons | Left Icon | Right Icon |
| --- | --- | --- | --- | --- |
| Types | Contained | Outlined | | |
| States | Selected | Unselected | Disabled | |
| Size | Small | Medium | Large | |

### Element Pattern

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/chips_02_8d59b11014.png)

Four patterns are available depending on the situation. Patterns with icons are easier to recognize than the text-only patterns.

### Types

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/chips_03_e5cb325c4d.png)

Select "Contained" or "Outlined" depending on the desired design styles and situations. The Outlined type has a lower priority over the Contained type.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/chips_04_64dd4db8fa.png)

The Selected, Unselected, and Disabled states are provided. In Selected and Unselected states, Hover and Pressed states are provided depending on the interaction.

### Size

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/chips_05_5fc3dc1649.png)

Three sizes are provided: Small, Medium, and Large

## Usage

## Only Available for Multiple Items

### Do

In a chip, the container width is automatically adjusted according to the content length.
This option is available only when there are two ore more items.

![Do](/static/cef6c61fff777f0767851f8d1ca6961d/img_ldsg_components_chips_06_98c139544d.png)

### Don't

It cannot be used when there is only one chip that can be selected.

![Don't](/static/1d7f95354cea5e51ddf5772d762c82b5/img_ldsg_components_chips_07_6994358ecf.png)

## Design Specs

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/chips_08_eb89917423.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Left Icon (Optional) | Fill: Changeable / Default: $ldsg-color-white / Size: Unchangeable |
| 2 | Auto Width | The width is automatically adjusted according to the text length. |
| 3 | Text Label | Typography: Changeable / Color: Changeable / Default: $ldsg-color-white |
| 4 | Right Icon (Optional) | Fill: Changeable / Default: $ldsg-color-white / Size: Unchangeable |
| 5 | Container | Fill: Changeable / Default: $ldsg-color-brand-primary / Border Color: / Contained: Unchangeable / Outlined: Changeable / Border Width: Changeable / Border Radius: Changeable / Default: Phill / Padding: Unchangeable |
