# Radio Button

- Family: `inputs`
- Source: https://designsystem.line.me/LDSG/components/inputs/radio-button-en
- Source slug: `/LDSG/components/inputs/radio-button-en`

## Summary

Radio buttons allow you to select one out of two or more items in the same group.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/radio_button_01_18a064300a.png)

- Container

- Text Label

- Description (Optional)

## Element Patterns and Types

| Description | True | False | |
| --- | --- | --- | --- |
| States | Enabled | Disabled | Error |
| Selected | True | False | |

### Description

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/radio_button_02_c152f5411a.png)

You can select whether to use a description. Description is not used by default.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/radio_button_03_5d98f378f4.png)

A radio button may have the normal and selected states. The states may be used in duplicate except for the "Disabled" state. The "Hover" and "Pressed" states are not provided in the design library, and the states are automatically applied during development.

##### General States

| Enabled | Indicates that the component is available. |
| --- | --- |
| Disabled | Indicates that the component is not available. / Option changes are not available in this state. |
| Hover | A state indicating that the mouse cursor is placed over an element, which is available only in PC and web environments. / This state is not available when "Disabled" is selected. |
| Pressed | Provided for the "Mouse Down" or "Touch Down" states. / This state is not available when "Disabled" is selected. |
| Error | Indicates an error when a required selection has not been made or a wrong option has been selected. Users can change the selection states. |

##### Select States

| Selected | Indicates that a checkbox has been selected. |
| --- | --- |
| Unselected | Indicates that a checkbox has not been selected. / This option is used by default. |

## Behavior

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/radio_button_04_86773a6f47.png)

A state where no selection has been made can be set as the default, but once a selection has been made, you cannot deselect the selected item to revert to the original state where no selection has been made.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/radio_button_05_7bea4c69bb.png)

You can select one item in the group.

## Usage

## Do / Don't

### Do

Because radio buttons are mutually exclusive, you can select only one item in one group.

![Do](/static/fd62505161e4e3faf3d216912f956e32/radio_button_06_e94576483e.png)

### Don't

You cannot select multiple items.

![Don't](/static/56a9cbb4613f4fb74f396a8f3dfebfff/radio_button_07_7723704fc1.png)
