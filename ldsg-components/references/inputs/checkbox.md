# Checkbox

- Family: `inputs`
- Source: https://designsystem.line.me/LDSG/components/inputs/checkbox-en
- Source slug: `/LDSG/components/inputs/checkbox-en`

## Summary

Checkboxes are input elements used for multiple user selections.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/checkbox_01_0608d8e59d.png)

- Container

- Text Label

- Description text (Optional)

## Element Patterns and Types

| Description | True | False | |
| --- | --- | --- | --- |
| States | Enabled | Disabled | Error |
| Selected | Selected | Unselected | Indeterminate |

### Description

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/checkbox_02_bbd183ebb2.png)

You can select whether to use a description. Description is not used by default.

### States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/checkbox_03_682a812023.png)

A checkbox may have the normal and selected states. The states may be used in duplicate except for the "Disabled" state. The "Hover" and "Pressed" states are not provided in the design library, and the states are automatically applied during development.

### General States

| Disabled | Indicates that the component is not available. / Option changes are not available in this state. |
| --- | --- |
| Hover | A state indicating that the mouse cursor is placed over an element, which is available only in PC and web environments. / This state is not available when "Disabled" is selected. |
| Pressed | Provided for the "Mouse Down" or "Touch Down" states. / This state is not available when "Disabled" is selected. |
| Error | Indicates an error when a required selection has not been made or a wrong option has been selected. Users can change the selection states. |
| Enabled | Indicates that the component is available. |

### Select States

| Selected | Indicates that a checkbox has been selected. |
| --- | --- |
| Unselected | Indicates that a checkbox has not been selected. / This option is used by default. |
| Indeterminate | When there are multiple groups of selection items under a checkbox, this option is provided when the selection states are different for the subordinate selection items. |

## Behavior

### Nesting

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/checkbox_04_899ccec436.png)

A parent component under which children components can be added. When the parent checkbox has been selected or deselected, the all children checkbox states the change identically to the parent checkbox state.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/checkbox_05_4690b61b9a.png)

When the children checkboxes have mixed selection states, the parent checkbox state becomes 'Indeterminate". When the checkbox in the "Indeterminate" state is selected, all children checkbox states change to "Selected".

## Usage

### Single Item

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/checkbox_06_ade52cc9d1.png)

This option is used for mutually exclusive selections to choose one of the two states.

## Multiple Items

### Do

Use checkboxes to allow users to make multiple selections.

![Do](/static/e10cc4f50e3739e9df5dcba3443f5774/checkbox_07_80fab659fe.png)

## For a Large List

### Do

Provide a simple and clear text label.
When the text is long, provide a key text in the label area and place the additional information in the description area.

![Do](/static/510bf40dd824cd94de47908d3079ffb6/checkbox_08_f93d422141.png)

### Don't

Do not use complicated text labels that are in two or more lines.

![Don't](/static/9457d821da436ae1f120e4e8483ac5d5/checkbox_09_08e5b43d7a.png)
