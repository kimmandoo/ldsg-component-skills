# Top Navigation LIFF Dependency

- Source: https://designsystem.line.me/LDSG/components/systems/liff-view-en

## Summary

LIFF (LINE Front-end Framework) is a modal view used in the LINE app, and it supports various view types.
Full-flex view is recommended for the family service, but sub window is recommended for certain cases.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_component_LIFF_views_01_bce7265594.png)

- Top Navigation (LUI Header)

- Native Close Button

- Sheet

- Dimmer

## Element Patterns and Types

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_component_LIFF_views_02_be983815c2.png)

Full-flex view is used on top of the LINE app, and sub window is used on top of the full-flex layer for the family service.

### Full-flex

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_component_LIFF_views_03_2fd898f34c.png)

In full-flex view, the close button on the right (2) is native and cannot be modified in the web.
It is placed on the topmost layer.
Top Navigation (1) is implemented in the web, and you can select options based on the guide.

### Sub Window

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_component_LIFF_views_04_1bdc217763.png)

The native close button (2) in sub window can be an icon or text.
It can be placed either at the top right or left.
Top navigation uses the same top navigation UI (1) regardless of OS.
Refer to the [top navigation](https://designsystem.line.me/LDSG/components/navigations/top-navigation-en) for more information.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_component_LIFF_views_05_6ee6c96578.png)

There are 3 view types based on their height for sub window.
The height for each view type is as follows.

| | Compact | Tall View | Full View |
| --- | --- | --- | --- |
| Height | 50% | 80% | 100% |

## Behavior

### Open / Close Window

##### Full-flex

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/LIFF_views_06_e65e5d758d.gif)

Called when the service button is selected in the LINE App.
It is closed when a user taps the close button on the top right.
Only slide in/out transitions are possible, and motion values cannot be modified.

##### Sub Window

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/LIFF_views_07_7eef651501.gif)

Called from the LINE App or full-flex view.
It is closed when a user taps the close button on the top right.
Only slide in/out transitions are possible, and motion values cannot be modified.

## Usage

### Full-flex

When using the full-flex view, you should pay attention to the native close button on the top right.
The color or position of this button cannot be changed, and it is always located on the topmost layer.
It should be designed to make this button clearly visible, and you should also make sure that users do not easily tap the close button by mistake.

##### Popup on Full Flex

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/LIFF_views_08_4fd18acb24.gif)

When a pop-up is called from the full-flex view, the dimmer is placed on the entire screen.
The close button on the top right is located on the dimmer layer.
When a user taps this close button, it closes the entire service.
When using a pop-up in the LIFF browser, you should pay attention to the pop-up size to ensure that users do not easily tap the close button by mistake.

##### Light / Dark Mode

Full-flex view supports the dark mode.
As for the dark mode, the close button is provided in white.
In this case, the top Navigation should also be aligned with the respective modes.

Solid Background

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_component_LIFF_views_09_a664577b7e.png)

When the background is either white or black, the background color of the top Navigation should be changed according to mode change.

Transparent Background

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_component_LIFF_views_10_1d4c1b5437.png)

Background color can be transparent.
When the background of the top navigation is transparent, you should use a dark background color for the entire page to ensure the visibility of elements on the page.

##### Use with Scrollable Sheet

Transparent Background

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/LIFF_views_11_949f02076d.gif)

Your browser does not support the HTML5 video element.
When using a solid background color, A) the background color of the top navigation should be kept transparent regardless of scroll or B) the background color of the top navigation can be changed accordingly.

Background Image

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/LIFF_views_12_7a06cff157.gif)

Your browser does not support the HTML5 video element.
When the background of the top navigation is transparent and the layer below has images, you need to carefully select background images as the color of elements cannot be changed.
When using a banner, you need to make the top of the image bright or dark to ensure the visibility of elements.
When changing a page or scrolling the bottom sheet, you can A) change the background of the top navigation from transparent to a solid color or B) blur the background.

### Sub Window

Sub window is used to provide a modal screen in the full-flex view.
Take heed of the following.

- The use of sub window should be limited to transition the focus from the existing content to the new content.
e.g. Search, take a photo, write a post, scan QR code or edit photo

- Only simple tasks should be performed on the sub window, and users should be able to return to the main window during or immediately after the task is completed.
 e.g. Share

##### Search

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_component_LIFF_views_13_3229d06aeb.png)

Consider using the sub window when using the entire screen for search.

##### Add & Edit

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_component_LIFF_views_14_819a6f5818.png)

Use the sub window when returning to the main window after completing an additional task or editing.
Text button can be placed at the top right in the sub window.
Also, the close button can be provided as text.

##### Share

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_component_LIFF_views_15_f6d620831e.png)

Use the sub window when returning to the main window after sharing content.
Text button can be placed at the top right in the sub window.
