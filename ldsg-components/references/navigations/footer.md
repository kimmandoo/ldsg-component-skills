# Footer (Mobile Only)

- Family: `navigations`
- Source: https://designsystem.line.me/LDSG/components/navigations/footer-en
- Source slug: `/LDSG/components/navigations/footer-en`

## Summary

The footer is located at the bottom of the page and provides supplementary information that cannot be displayed in the header, such as the copyright information, links to other pages within the site, and social media links.

## Extracted Guidance

## Anatomy

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_footer_01_fb261c8831.png)

- Divider (Optional)

- Social Media Links (Optional)

- Items

- Copyright

- Container

## Element Patterns and Types

| Social Icon | True | False |
| --- | --- | --- |

### Social Icon

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_footer_02_7632198039.png)

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_footer_03_be1dde5926.png)

You can select whether or not to provide social media icons in the footer.
Depending on the container height and content alignment, footers are categorized into Footer for Side Drawer and Footer for Full Width.

### Child Elements

##### Social Icon

You can choose from two types, Circle Solid and Ghost, as well as two sizes, M and L.
The maximum number of social icons that can be placed horizontally is 5 in size M and 6 in size L.
No restrictions apply to the total number of social icons.

| Type | Circle Solid | Ghost |
| --- | --- | --- |
| Size | M (30px) | L (36px) |

## Usage

## Application Footer Only

### Caution

The footer should only provide applications, such as copyright, terms of use, privacy, and security.
Do not introduce a new item since the footer is not for dividing content.

![Caution](/static/19ff9f511c9c262651793c0f23636a99/img_ldsg_components_footer_07_487515cb4c.png)

## Design Specs

### Resizing

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_footer_06_0fb9c2ee41.png)

| | Element | Description |
| --- | --- | --- |
| 1 | Width | Fixed Width: 375px / Maximum margin at both ends: 24px / The width cannot be changed. |
| 2 | Height | Auto Height / It is determined based on the number of social icons, the number of items, and the number of characters in the copyright text. |
| 3 | Social Media Links | Auto Height / The maximum number of social icons that can be placed horizontally is 5 in size M and 6 in size L. / No restrictions apply to the number of social icons that can be placed vertically. |
| 4 | Items | Auto Height / Items can be placed while maintaining the maximum margin at both ends (24px). / No restrictions apply to the number of items that can be placed vertically. |
| 5 | Copyright | Maximum margin at both ends: 24px / Copyright text can be written while maintaining the maximum margin at both ends (24px). |

### Placement

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_footer_05_e565b04930.png)

The footer is located at the bottom of the page and side drawer.

### Styles

![image](https://vos.line-scdn.net/strapi-cluster-instance-bucket-474/img_ldsg_components_footer_01_40d326e38e.png)

| | Element | Properties |
| --- | --- | --- |
| 1 | Divider (Optional) | Width: Changeable / Default Screen Width: 375px / Thickness: Changeable / Default: 1px / Color: Changeable / Default: ldsg-opacity-black-5 |
| 2 | Social Media Links (Optional) | Type: Changeable / Default: Circle Solid / Size: Changeable / Default: L (36) / Color: Changeable / Default: ldsg-color-gray-500 |
| 3 | Items | Font: Changeable / Default: ldsg-typography-en-title-xs-100 / Color: Changeable / Default: ldsg-color-gray-500 / Divider: Fixed / Default / Width: 11px / Height: 1px / Padding: 12px |
| 4 | Copyright | Font: Changeable / Default: ldsg-typography-en-title-xs-100 / Color: Changeable / Default: ldsg-color-gray-400 |
| 5 | Container | Width: Fixed / Default: 375px / Height: Changeable / Default: Max 667px / Color: Changeable / Default: ldsg-color-gray-150 |
