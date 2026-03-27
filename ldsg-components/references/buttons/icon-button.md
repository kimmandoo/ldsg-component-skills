# Icon Button

- Family: `buttons`
- Source: https://designsystem.line.me/LDSG/components/buttons/icon-button-en
- Source slug: `/LDSG/components/buttons/icon-button-en`

## Summary

Comprised of an icon and a label, used as an element of another component.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_icon_button_01_19e9d0cf8c.png)

- Container

- Icon

- Text

## Element Patterns and Types

| Type | Contained | Outlined | Slot |
| --- | --- | --- | --- |
| States | Enabled | Disabled | |
| Size | S (32) | L (52) | |

### Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_icon_button_02_ed47687390.png)

Select from contained, outlined and slot types in consideration of a given design style and situation.
You can use another image or graphic element instead of an icon with the slot type.
Use LAICON for icons.
Refer to [Iconography](https://designsystem.line.me/LDSG/foundation/iconography-en) for more information.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_icon_button_03_16ff10b0fb.png)

Four types of states available with enabled and disabled only supported in the component library.
Use $ldsg-color-disabled-gray(#E4E4E4) for the disabled state.

### Size

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_icon_button_04_6707e1ce26.png)

Two sizes available. It's recommended to use one of the provided sizes.
You can use an icon without a label if the icon is self-explanatory as a straightforward metaphor.

### Badge Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_icon_button_05_b20cc0aabf.png)

You can use a badge option.
Refer to the documentation on [Badge](https://designsystem.line.me/LDSG/components/indicators/badge-en/) for more information.

| Option Name | Description |
| --- | --- |
| None | Provided as default where the badge option is not used. |
| Dot Badge | Used to display a status update for an existing menu or service. |
| Number Badge | Used to display the count of updates. / Numbers from 1 to 999 placed within the circular badge. / '999+' for any update count bigger than 999. / Badge container width automatically adjusted for the given count. |

## Icon Button Group

Use an icon button group for multiple icon buttons.

### Size

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_icon_button_06_af71f02192.png)

Two sizes available, depending on the size of icon button.
It's recommended to use one of the provided sizes.

### Number of Items

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_icon_button_07_ff59b72115.png)

Select the number of icon buttons to include. Choose at least 3 icon buttons up to 5 icon buttons.
Consider using the expanded option for 6 icon buttons or more.

## Usage

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_icon_button_08_f3bca1c78d.png)

There should be the same spacing between buttons.

## Do / Don't

### Do

Text should be simple enough for anyone to understand.

![Do](/static/7b45c9f6723d0babb42f86839551034e/img_ldsg_components_icon_button_09_43db621424.png)

### Don't

Don't mix with icon only buttons.

![Don't](/static/be6e881a9f254f3171c678b704fd0c00/img_ldsg_components_icon_button_10_e15fbce07a.png)

### Caution

Pay attention not to have a line break in the label.

![Caution](/static/f89ec6d293305d1b24785423cbdeba76/img_ldsg_components_icon_button_11_e046d5bf88.png)

### Don't

Don't use a short form for the label as it can be unclear.

![Don't](/static/8963f088ee1589c3f6193319705a704b/img_ldsg_components_icon_button_12_4b9f713451.png)

### Do

Recommend using a single color and style for the icon button group.

![Do](/static/3db7c66a6e2e396d8654fb9e384b63f4/img_ldsg_components_icon_button_13_32f3b57b5c.png)

### Caution

Take heed of using multiple colors for the icon button group as users could find its activation status confusing.

![Caution](/static/32dbcbe92b355c5cfa5ed61cebee545a/img_ldsg_components_icon_button_14_b4e1e89527.png)

### Caution

Ensure if each icon clearly represents its meaning without a label.

![Caution](/static/cea73501a212386cbea215579c11ec06/img_ldsg_components_icon_button_15_cb2922a20f.png)

## Design Specs

### Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_icon_button_01_7945ad00e9.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Container | The width is automatically adjusted to the length of the text (3). / Color: Changeable / Hover: Opacity: 70% / Pressed: Opacity: 50% |
| 2 | Icon | Iconography: Changeable / Contained: Unchangeable / Outlined: Unchangeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-black / Disabled: ldsg-color-disabled-gray |
| 3 | Text | Typography: Changeable / Size: Unchangeable / Color: Changeable / Default: ldsg-color-black / Disabled: ldsg-color-disabled-gray |

## Customization

| Icon | Select from LAICON icons / Select from LINE Design System for Global Family Service (LDSG) Foundation Color |
| --- | --- |
| Typography | Select from LDSG typography / Recommended not to change the font size / Select from LDSG Foundation Color |
