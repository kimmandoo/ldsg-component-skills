# Avatar

- Family: `contents`
- Source: https://designsystem.line.me/LDSG/components/contents/avatar-en
- Source slug: `/LDSG/components/contents/avatar-en`

## Summary

An avatar is a component used to describe a user, which may be composed of an image or text from the user name.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/avatar_01_3ff7113a94.png)

- Image Container

- Text Container

- Badge

- Initial Text

## Element Patterns and Types

Two element patterns and options for the size, badge, and outline are provided.

| Element Patterns | Image | Initial Text | | | | | |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Size | XXS | XS | S | M | L | XL | XXL |
| Badge | None | Number | Icon | Dot | | | |
| Outline | True | False | | | | | |

### Element Pattern

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/avatar_02_a9b15db1ab.png)

The image type that can include images and the initial type that can provide the initial text of a user name are available. The image type is provided with a default image. Users can change the text and container color of the initial type.

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/avatar_03_195dfeb9e7.png)

If a user image for the avatar is not provided, a random image is provided by default.

### Size

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_avatar_04_33c9fe5242.png)

Seven size variations are provided. It is recommended to use the provided sizes.

| Size Option | XXS | XS | S | M | L | XL | XXL |
| --- | --- | --- | --- | --- | --- | --- | --- |
| In Pixel | 24 | 32 | 42 | 50 | 60 | 72 | 118 |

### Badge Option

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/avatar_05_cd0f3ec668.png)

Four badge options are available. Only "None" can be selected for the XS and S size options.

| Option | Description |
| --- | --- |
| None | No other elements, such as a badge, are present. |
| Number | Indicates the number of notifications. Use the notification badge. |
| Icon Button | A badge-style button icon. You can change the icon and specify the action for when it is selected. |
| Dot | Indicates the presence of notifications. Use the notification badge. |

## Behavior

### Interaction States

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/avatar_06_ab9e3ef27e.png)

You can specify the selectable options ("Clickable" or "Touchable"), and the "Hover" and "Pressed" states become available when the element is selectable.

| Hover | Opacity: 70% |
| --- | --- |
| Pressed | Opacity: 50% |
