# Action Button

- Family: `buttons`
- Source: https://designsystem.line.me/LDSG/components/buttons/action-button-en
- Source slug: `/LDSG/components/buttons/action-button-en`

## Summary

Buttons are used to confirm or execute user actions. Three button types are provided: Fixed, Flexible, and Full-Bleed

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/button_01_89b35064f7.png)

- Icon (Optional)

- Text Label

- Container

## Element Patterns and Types

| Flexible | Fixed | Flexible | | | |
| --- | --- | --- | --- | --- | --- |
| Element Pattern | Icon + Text | Text Only | Icon Only | | |
| Type | Contained | Outlined | Ghost | | |
| States | Enabled | Disabled | | | |
| Size | XL | L | M | S | XS |

### Flexible

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/button_02_712792459a.png)

- Fixed buttons do not have fixed padding values on the sides and the widths can be freely adjusted.

- Flexible buttons have fixed padding values on the sides and the widths are adjusted according to the number of characters.
Do not adjust the widths when using them.

### Element Pattern

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_compononts_buttons_03_27a440c13b.png)

Three patterns are provided depending on the presence of icons: Icon + Text, Text Only, and Icon Only The Icon + Text pattern is easier to recognize than other patterns.

### Type

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/button_04_c247d3d9ab.png)

The Contained, Outlined, and Ghost types are provided according to the container properties.
Ghost buttons have areas just like those of the fixed buttons or flexible buttons, even if they do not have containers.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/button_05_d02a96e417.png)

Four states are provided by default. The Hover state is used for PC web only.
The Disabled state uses the disabled state color ($ldsg-color-disabled-gray, #E4E4E4) regardless of the enabled state color.

### Full-Bleed Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/button_06_7efe30ecc1.png)

Full-bleed buttons use 100% of the widths. Contained buttons without radiuses are used.
Use this option when designing a screen for devices that have the Home indicator (375x812 or larger).

| Option Name | Options | Description | |
| --- | --- | --- | --- |
| iPhone Home Button | True | False | Use this option to design iOS device screens larger than those of the iPhone X. |
| Icon | True | False | You can select whether to use an icon. |

## Usage

### Full-Bleed Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/button_07_24b0c1b73c.png)

When a full-bleed button is used, it is fixed at the bottom and it does not scroll.
Also, the same color used for the button is used for the Home indicator.

## Multiple Buttons

### Do

Buttons can be vertically aligned.
In a pop-up message, the top button has the highest priority and the priority decreases as the button position goes down.

![Do](/static/c3f2cea5db55f62b8d6edb7ad0b60570/button_09_8b6f1e4046.png)

### Caution

Be careful when using three or more buttons in a row.

![Caution](/static/11b16c0682fedaee85dac948176eefd2/button_08_ba599ade5b.png)

## Priority

### Do

When placing buttons side-by-side, place the button with more importance in the task on the right.

![Do](/static/f1307b01bfe871dc8cdaf78aef3ae234/button_10_1a89a70e0b.png)

### Don't

On a full screen, do not place a button with higher priority at the bottom.

![Don't](/static/d7e1b13a23e6185ed8ebf9aff246f10f/img_ldsg_components_buttons_11_144aae62c7.png)

## States

### Do

The button must stay disabled if the required user's tasks, such as user inputs, are incomplete.

![Do](/static/a1d8c6a493d8b223f33e9a2878a8125c/button_12_a83fb44466.png)

### Don't

Do not keep the button enabled if the required user tasks are incomplete.

![Don't](/static/2ffce78cd90e78d4f26a5aa6106cbe4b/button_13_9e38679bdf.png)

## Customization

| Background Color | Users can change the color within the foundation colors provided by the LINE Design System for Global Family Service (LDSG). |
| --- | --- |
| Radius | Select one from 3, 5, or 7. |
| Typography | Users can change the font within the LDSG Typography. / It is recommended not to change the font size. / Users can change the color within the foundation colors provided by the LDSG. |
| Icon | Select one of the LAICON icons. / Users can change the color within the foundation colors provided by the LDSG. |
