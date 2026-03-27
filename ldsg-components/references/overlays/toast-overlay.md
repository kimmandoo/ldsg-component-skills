# Toast Overlay

- Family: `overlays`
- Source: https://designsystem.line.me/LDSG/components/overlays/toast-overlay-en
- Source slug: `/LDSG/components/overlays/toast-overlay-en`

## Summary

A toast overlay is used to provide system status notifications, such as error, completion, and loading progress messages. The icon toast and text toast components are available, which must be selectively used according to the component's attention level.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_01_afb50077e0.png)

- Container

- Text

- Icon

## Element Patterns and Types

### Icon Toast

A component that is provided with an icon which may be used to select the text and icon type options. It is used to provide feedback with a higher level of attention than the Text Toast.

| Text | True | False | | |
| --- | --- | --- | --- | --- |
| Icon Type | Check Mark | Loading | Exclamation Mark | Custom |

### Text Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_02_8c53b90409.png)

You can select whether to use the text option. The text must not exceed a single line when it is used.

### Icon Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_03_2c93c98c21.png)

You can select the icon options. Three icon options and labels are provided, and you can change the labels if needed. If you select the custom option, you can add an icon of your choice.

### Text Toast

It is a component that provides only text and you can select options for the position on the screen and the number of lines.

| Position | Center | Bottom |
| --- | --- | --- |
| Number of Line | Single | Multiple |

### Position

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_04_230510a8b1.png)

Select the center or bottom alignment option. Be careful when you select the alignment option because the two options provide quite different designs.

### Number of Line

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_05_10cb0d5eaf.png)

This option sets the number of lines: "Single Line" or "Multiple Lines" The container width is adjusted based on the left and right margins for the "Single Line" option, whereas the width is fixed and the height is adjusted according to the number of lines for the "Multiple Line" option.

## Behavior

This option allows the element to appear with a specific trigger and automatically disappears. Toast overlays cannot be forcibly terminated by user actions.

### Appear and Disappear without Loading

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_06_6f157a53de.gif)

Appears when the user action is made and disappears after four seconds.

### Appear and Disappear with Loading

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_07_fe10c2972c.gif)

For the icon toast element, you can set an option to add the loading status. When the loading status option has been added, the icon and text are displayed in a toast message after the loading is complete and they disappear after N seconds. For a text toast, the loading text "Loading" is provided and the entered text string is displayed after the loading is complete.

## Usage

It is used for simple information that does not require additional user interaction. Consider using a pop-up message or snackbar instead, according to the attention level.

### Consider Attention Level

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_08_a0e884ef40.png)

Select a toast type according to the importance of the provided feedback and message. A lower attention level provides low adverse effects against the flow but users may easily miss the feedback. Use this option to provide feedback that will not cause a problem if it is missed. A higher attention level provides more adverse effects against the flow. See the Dialog UX Guide(TBU) to choose another dialog component if a higher attention level is required.

### Prompted without User Action

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_09_71964cf7b3.gif)

### Prompted by User Action

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_10_31523f6be5.gif)

Provides a toast overlay as the feedback to a user action. The displayed toast overlay must reflect the feedback to the action on the screen. For example, when a heart icon is selected, a toast overlay may be provided after the heart icon has been filled.

## Design Specs

### Placement

##### Center

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_11_cb017a2694.png)

The center placement always aligns icons and toast messages in the center of the screen.

##### Bottom

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_12_ed50a1bed2.png)

The bottom placement requires a margin of at least 16px from the bottom edge of the device screen. On devices that provide indicators at the bottom, such as iPhone X, or if the screen has bottom tabs, a margin of at least 16px is required from the bottom element.

| Value | Description |
| --- | --- |
| Bottom | Changeable / Default: 16px / Minimum: 16px |

### Resizing

##### Icon Toast

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_13_32cb862b6c.png)

| | Element | Description |
| --- | --- | --- |
| 1 | Width | A fixed width value that cannot be changed. |
| 2 | Height | A fixed height value that cannot be changed. |

##### Text Toast - Center

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_14_c52f70b945.png)

| | Element | Description |
| --- | --- | --- |
| 1 | Width | The width is adjusted according to the text length and the padding value is maintained. |
| 2 | Height | The height is adjusted according to the text size. |
| 3 | Padding | A fixed padding value that cannot be changed. |

##### Text Toast - Bottom

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/toast_overlay_15_f478bb10db.png)

| | Element | Description |
| --- | --- | --- |
| 1 | Width | The value does not change regardless of the text length. / Users can freely adjust the width. / Default: Device width - 32 |
| 2 | Height | The height value is automatically adjusted according to the number of lines in the text. |
| 3 | Padding | A fixed padding value that cannot be changed. |

### Styles

| | Element | Description |
| --- | --- | --- |
| 1 | Container | Size: refer to the resizing section of this document / Background Color: Unchangeable / Value: $ldsg-opacity-black-80 |
| 2 | Text | Font: Unchangeable / Value: ldsg-typography-text-m-100 / Color: Unchangeable / Value: ldsg-color-gray-100 |
| 3 | Icon | Custom Type: Can be replaced with icons in LAICON / Color: Unchangeable / Value: ldsg-color-white |
