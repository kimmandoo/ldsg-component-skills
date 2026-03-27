# Tooltip

- Family: `overlays`
- Source: https://designsystem.line.me/LDSG/components/overlays/tooltip-en
- Source slug: `/LDSG/components/overlays/tooltip-en`

## Summary

A tooltip is a component that is used to provide additional information. Large and Small sizes are available, and each size has different component options.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tooltip_01_acfd19070a.png)

- Container

- Tooltip Text

- Arrow (Optional)

- Close Button (Optional)

- Primary Action Button (Optional)

- Secondary Button (Optional)

## Element Patterns and Types

| Size | L | S |
| --- | --- | --- |
| Close Button | True | False |
| Primary Action Button | True | False |
| Secondary Button | True | False |

### Size

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tooltip_02_8d964263ae.png)

Large and Small sizes are provided. The primary and secondary buttons can be used only in large tooltips. Users can freely adjust the size of large tooltips. The width of small tooltips change according to the text length.

### Close Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tooltip_03_755400cce3.png)

You can select whether to provide the close button in the top-right corner. In a large tooltip, removing the button expands the text area to the button area. When the close button is not provided, users can click an area other than the tooltip to close the tooltip.

### Primary Action Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tooltip_04_b253920491.png)

You can select whether to use action buttons. Action buttons may not be provided unless emphasis on the selection of action buttons is required.

### Secondary Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tooltip_05_91b08e9443.png)

Secondary buttons have lower priority in tooltips and they allow users to access useful content. Secondary buttons may not be provided unless there are actions to emphasize and additional information to provide.

## Behavior

### Interaction States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tooltip_06_3071e21bf3.png)

Only the button areas are selectable and the Hover and Pressed states are provided.

### Appear

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_tooltip_07_e6ebf13555.png)

You can select specific triggers, such as buttons and icons, to provide tooltips in the relevant area.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_tooltip_08_5da0bab197.png)

A tooltip may be provided when a page is accessed without a user action.

### Dismiss

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_tooltip_09_59aca78821.png)

If there is a close button, users can click it to close the tooltip.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_tooltip_10_c6ead2dc41.png)

If a close button is not provided, users can click an area outside the tooltip to close it.

## Usage

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_tooltip_11_1d9155224b.png)

You can use this option to provide a description of a specific feature or promotional information.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_tooltip_12_e53d57f8a1.png)

In a large tooltip, you can expand the tooltip to fullscreen, excluding the minimum margins (8 each for the left and right).

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_tooltip_13_1c85efea00.png)

Small tooltips may be used to provide brief information about specific elements.

## Do / Don't

### Caution

Users who cannot click or tap cannot access the tooltip buttons.
Buttons in a tooltip must also be provided outside the tooltip.
Do not include important actions in a tooltip.

![Caution](/static/2f6adb8b43779e836be9a3ab2a791024/img_ldsg_components_tooltip_14_1791c6a978.png)

### Caution

It is recommended to avoid providing tooltips in the dimmed area of the background unless it is necessary to emphasize the tooltip.

![Caution](/static/80b5872dc1d71fb8f01db4718b7ea1f4/img_ldsg_components_tooltip_15_fb56429da9.png)

### Don't

Do not use a small tooltip if the text will be long.
Consider using a large tooltip instead.

![Don't](/static/265b26f3d25f09e189d33e9b6ec8ac9f/img_ldsg_components_tooltip_16_8a0fcb3047.png)

## Design Specs

### Placement

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_tooltip_17_300de8281d.png)

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_tooltip_18_18530fb96c.png)

Place tooltips at least 8 pixels away from the starting and ending edges of the screen. Also, provide tooltips 2 to 8 pixels away from the elements that are explained by the tooltips.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tooltip_19_f069b4408b.png)

Arrows may be used in all areas except for the top, bottom, left, and right radius areas. In the library, arrows are provided separately from tooltips. You can group the elements after adding them.

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tooltip_20_342fadef07.png)

| | Value | Description |
| --- | --- | --- |
| 1 | Padding | A fixed value that is maintained regardless of the component size. |
| 2 | Margin Between Text and Button Area | A fixed value that is maintained regardless of the component size. |
| 3 | Auto Height | Changes according to the text length and the presence of button areas. |
| 4 | Adjustable Width | Users can freely change the value. |
| 5 | Auto Width | The width is adjusted according to the text length. |
| 6 | Fixed Height | The height of a small tooltip is fixed and line breaks are not allowed. |

##### Example 1. Stretch The Width

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tooltip_21_e517a972fa.png)

Users can adjust the width. The number of lines in a text changes according to the set width.

##### Example 2. Auto Height

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/tooltip_22_6e4dbeb8a8.png)

The height increases as the text becomes longer and the width stays fixed. There is no limitation to the length but it is recommended to keep the number of rows to less than three.
