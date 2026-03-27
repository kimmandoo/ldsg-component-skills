# Floating Action Button

- Family: `buttons`
- Source: https://designsystem.line.me/LDSG/components/buttons/floating-action-button-en
- Source slug: `/LDSG/components/buttons/floating-action-button-en`

## Summary

Floating action buttons are placed at the top layer and used to trigger important actions.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_Floating_Button_01_d1ff44a45e.png)

- Main Button Container

- Icon

- Button Label

- Child Button Container

- Child Button

## Element Patterns and Types

### Circle Floating Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_Floating_Button_02_521f385a06.png)

- Expandable Floating Button: Button for multiple actions.
Selecting this button will show the sub actions with child buttons.

- Single Action Floating Button: Button for one action.
Selecting this button will run the action associated with the button.

- Expandable Floating Button: Button for multiple actions.
Selecting this button will show the sub actions with child buttons.

### Pill Floating Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_Floating_Button_03_17800bb6f9.png)

- Use this button to induce additional actions, such as Refresh.

- Patterns vary depending on the left icon options.

- Place this button at the top, bottom, or center of the screen.

- Selecting the button will run the action associated with the button immediately (works same as the single action floating button of circular type).

## Behavior

### Circle Floating Button

##### Expandable Floating Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/Floating_Button_06_8afe0b4e15.gif)

- Available in two states: Default and expanded.

- Selecting the main button will change the status to Expanded, and child buttons will be displayed along with the dimmer.

- In the Expanded status, the main button's icon is changed to the close icon.

### Pill Floating Button

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/Floating_Button_07_5239cf445a.gif)

- Selecting the button will run the action immediately.

- See [Skeleton](https://designsystem.line.me/LDSG/components/contents/skeleton-en) Behavior.

## Usage

## Do / Don't

### Don't

Do not use non-intuitive icons.

![Don't](/static/b3526f9ab858066d26b66374f74abe47/img_ldsg_template_Floating_Button_06_c4ca5c3d04.png)

### Don't

Do not combine this with additional elements.

![Don't](/static/0fd1f7180fabdda6eb3cac9d31a82ce2/img_ldsg_template_Floating_Button_07_9635c8225d.png)

## Do / Don't

### Don't

Do not add text inside the floating button.

![Don't](/static/b4112094164418cafc9a6a080b04fc79/img_ldsg_template_Floating_Button_08_7276c0fe0f.png)

### Don't

Do not use more than five buttons except for main button.

![Don't](/static/8c6104c2362681ccef2b1fbc59b3e2b1/img_ldsg_template_Floating_Button_09_8198815e66.png)

## Design Specs

### Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_Floating_Button_10_4fbf27d949.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Main Button Container | Fill: Changeable / Default: ldsg-color-brand-primary / Shadow: Changeable / Default : ldsg-shadow-on-white-200 / Size: Unchangeable |
| 2 | Main Button Icon | Fill: Changeable / Default: ldsg-color-white / Size: Unchangeable |
| 3 | Child Button Label | Fill: Changeable / Default: ldsg-color-white / Shadow: Changeable / Default : ldsg-shadow-on-white-200 / Size: Unchangeable |
| 4 | Child Button Container | Fill: Changeable / Default: ldsg-color-white / Shadow: Changeable / Default : ldsg-shadow-on-white-200 / Size: Unchangeable |
| 5 | Child Button Icon | Fill: Changeable / Default: ldsg-color-black / Size: Unchangeable |

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_template_Floating_Button_11_fda8e9543e.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Container | Fill: Changeable / Default: ldsg-color-white / Border Color: Changeable / Default : ldsg-color-gray-300 / Border Radius: Changeable / Default: ldsg-radius-circle / Shadow : Changeable / Default : ldsg-shadow-on-white-200 / Padding: Unchangeable / Width: Auto Width / Height: Unchangeable, Fixed Height |
| 2 | Icon(Optional) | Fill: Changeable / Default / Enabled: ldsg-color-black / Size: Unchangeable |
| 3 | Button Label | Typography: Changeable / Default: ldsg-typography-text-s-100 / Color: Changeable / Default: ldsg-color-black |
