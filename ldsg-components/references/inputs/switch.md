# Switch

- Family: `inputs`
- Source: https://designsystem.line.me/LDSG/components/inputs/switch-en
- Source slug: `/LDSG/components/inputs/switch-en`

## Summary

Switches allow you to instantly change the On/Off states.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/switch_01_af6b1a3f14.png)

- Text Label

- Description Text (Optional)

- Container

- Thumb

## Element Patterns and Types

| Description | True | False | |
| --- | --- | --- | --- |
| States | Enabled | Disabled | Error |
| On/Off | On | Off | |

### Description

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/switch_02_9ce155ae2c.png)

You can select whether to use a description text. Description is not used by default.

### States On/Off

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/switch_03_6b2ed449d0.png)

A switch may have normal and selected states. The states may be used in duplicates except for the "Disabled" state. The "Hover" and "Pressed" states are not provided in the design library, and the states are automatically applied during development.

##### General States

| Enabled | Indicates that the component is available. |
| --- | --- |
| Disabled | Indicates that the component is not available. / Option changes are not available in this state. |
| Hover | A state indicating that the mouse cursor is placed over an element, which is available only in PC and web environments. / This state is not available when "Disabled" is selected. |
| Pressed | Provided for the "Mouse Down" or "Touch Down" states. / This state is not available when "Disabled" is selected. |

##### Select States

| On | Indicates that the switch is turned on. |
| --- | --- |
| Off | Indicates that the switch is turned off. |

## Behavior

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/switch_04_42d3a93b43.gif)

When the switch is turned on or off, it will affect the relevant element instantly.
